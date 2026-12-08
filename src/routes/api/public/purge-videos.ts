import { createFileRoute } from "@tanstack/react-router";

/**
 * TEMPORARY one-shot helper: bulk-remove feed videos and their stored files.
 *
 * The browser client cannot delete storage objects (policies grant admins reads
 * and signed links only), and deleting one video at a time through the admin
 * server function cannot scale to ~1,100 videos. This route does the same work
 * in batches with the privileged client.
 *
 * SECURITY: /api/public/* bypasses site auth, so the handler verifies the caller
 * itself: the bearer token must belong to a user holding the admin role.
 * Delete this file once the purge has run.
 */

const BATCH = 100;

async function adminUserId(request: Request): Promise<string | null> {
  const auth = request.headers.get("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!token) return null;

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !data.user) return null;

  const { data: role } = await supabaseAdmin
    .from("user_roles")
    .select("role")
    .eq("user_id", data.user.id)
    .eq("role", "admin")
    .maybeSingle();

  return role ? data.user.id : null;
}

async function listAllPaths(
  from: (prefix: string, offset: number) => Promise<{ name: string; id: string | null }[]>,
  prefix = "",
  depth = 0,
): Promise<{ files: string[]; folders: string[] }> {
  const files: string[] = [];
  const folders: string[] = [];
  for (let offset = 0; ; offset += 1000) {
    const rows = await from(prefix, offset);
    if (rows.length === 0) break;
    for (const row of rows) {
      const path = prefix ? `${prefix}/${row.name}` : row.name;
      if (row.id == null) folders.push(path);
      else files.push(path);
    }
    if (rows.length < 1000) break;
  }
  if (depth < 4) {
    for (const folder of folders) {
      const nested = await listAllPaths(from, folder, depth + 1);
      files.push(...nested.files);
    }
  }
  return { files, folders };
}

export const Route = createFileRoute("/api/public/purge-videos")({
  server: {
    POST: async ({ request }) => {
      const userId = await adminUserId(request);
      if (!userId) return new Response("Forbidden", { status: 403 });

      const mode = new URL(request.url).searchParams.get("mode") === "backups" ? "backups" : "all";

      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

      const list = async (prefix: string, offset: number) => {
        const { data, error } = await supabaseAdmin.storage
          .from("videos")
          .list(prefix, { limit: 1000, offset, sortBy: { column: "name", order: "asc" } });
        if (error) throw new Error(error.message);
        return (data ?? []) as { name: string; id: string | null }[];
      };

      const { files: allFiles } = await listAllPaths(list);

      let paths = allFiles;
      if (mode === "backups") {
        const used = new Set<string>();
        for (let from = 0; ; from += 1000) {
          const { data: rows, error } = await supabaseAdmin
            .from("videos")
            .select("storage_path")
            .range(from, from + 999);
          if (error) return Response.json({ error: error.message }, { status: 500 });
          if (!rows || rows.length === 0) break;
          for (const row of rows as { storage_path: string }[]) used.add(row.storage_path);
          if (rows.length < 1000) break;
        }
        paths = paths.filter((p) => !used.has(p));
      }

      let removed = 0;
      for (let i = 0; i < paths.length; i += BATCH) {
        const chunk = paths.slice(i, i + BATCH);
        const { error } = await supabaseAdmin.storage.from("videos").remove(chunk);
        if (error) return Response.json({ error: error.message, removed }, { status: 500 });
        removed += chunk.length;
      }

      let rowsDeleted = 0;
      if (mode === "all") {
        const { count, error } = await supabaseAdmin
          .from("videos")
          .delete({ count: "exact" })
          .not("id", "is", null);
        if (error) return Response.json({ error: error.message, removed }, { status: 500 });
        rowsDeleted = count ?? 0;
      }

      return Response.json({ ok: true, mode, removed, rowsDeleted });
    },
  },
});
