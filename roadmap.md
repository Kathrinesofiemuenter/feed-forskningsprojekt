# Roadmap

- [x] Repair shared-player lifecycle, sound preference, and active-slide selection. Four sound tests passed; signed-in Chromium verified ten loaded videos with sound enabled, deliberate pause with mute/unmute, backward scrolling, return-to-app resume, and mobile rendering without runtime errors. Actual phone audio and mobile autoplay policies remain unverified; not published.

- [x] Convert 69 newly uploaded videos plus 37 additional uploads (106 total); browser playback/audio verified 106/106; 4,962.2 MB reduced to 621.2 MB. Original backups retained, temporary conversion helper removed, and database confirmed 1,074 converted videos with zero unconverted remaining. Actual phone autoplay remains unverified.

- [x] Remove automatic silent fallback and neighbor playback; default sound on and respect explicit mute. Three tests and ten consecutive audible browser videos passed; actual affected phone remains unverified and changes are not published.

- [x] Convert 67 newly uploaded videos (3 November 2026), including uploads finishing during conversion; playback/audio verified 67/67, 3,060.4 MB reduced to 315.8 MB; video identities and original backups preserved.

- [x] Repeat the published 100-user test with an independently checked recording setup, verify stored submissions and remove all temporary accounts/data; 100 datasets eventually verified after two follow-ups, not an uninterrupted pass. Playback remains unverified; findings recorded in load-test-report.md.

- [x] Convert existing feed videos to playback-compatible, smaller MP4 files, preserving content, identity and private access.
- [x] Repeat the post-conversion 100-user test against the published app, including overlapping stages, data read-back and temporary-data cleanup (29 October 2026). Findings in load-test-report.md: 96 feed logins, 95 verified surveys, 51 verified one-minute recordings; playback and concurrent microphone failures prevent readiness certification. Cleanup verified; original 78 accounts preserved.

- [x] Change the app color scheme to TikTok-inspired black, white, red, and cyan.
- [x] Remove social-action controls from uploaded videos while retaining playback and sound controls.
- [x] Cap each video at two showings per participant, never back-to-back.
- [x] Stop visitors without an account from opening stored video files.
- [x] Participants can only view videos via temporary server-issued links (no direct file access)
- [x] Translate the daily check-in to Danish (glad, tilfreds, håbefuld, bekymret, ensom, irritabel) and change the scale to 0–5.
- [x] Change the check-in scale to five buttons, 1–5, one choice per feeling.
- [x] Apply the revised Danish front-page wording, make 5 read "I meget høj grad", and give the feed points icon bubbles like the check-in cards.
- [x] Auto-retry logins so a whole room on one Wi-Fi signing in at once still gets in.
- [x] Test 100 concurrent login/feed requests, survey submissions, and voice memo uploads; verify saved data and clean temporary test records. Capacity failures and playback limits documented in load-test-report.md; no claim of 100-device readiness.
- [x] Load only nearby video links and offer a next-video control on playback errors without preparing the entire feed.
- [x] Extend and spread out temporary login retries.
- [x] Save survey/memo locally before sending, retry temporary refusals, and show delivery status.
- [x] Verify improvements with 11 tests and a real survey/recording flow including an injected 429; assess video compatibility separately without replacing originals. Sample is H.264/AAC MOV; bulk conversion and published 100-user retest are not performed.

- [x] Delete all 1,094 feed videos and all 2,191 stored files (~52 GB); verified 0 video rows and 0 storage files afterwards, temporary bulk-delete helper removed, build OK.
