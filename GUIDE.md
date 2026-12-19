# In This Town: how to make and post one episode
Keep the blocky 3D toy look, the big one-word captions and original music. Since 2026-12-17 the owner wants much more variety and higher quality: every video gets a different lead, format, place and music. The narrator voice stays the same: always `nico`, the voice of 006 (owner, 2026-12-18). Read FORMATS.md (do its variety check) and CAST.md (who and what is available). Episode 004 is the quality bar.

## Once per workspace
`bash setup.sh` must end with `setup ok` (installs packages, the stock voices and the speech checker from npm/pip).

## Each episode NNN (next number after the highest folder in episodes/)
1. Read `LEARNINGS.md`, `STORIES.md`, `FORMATS.md` and `CAST.md`. Do the variety check, then write a NEW story as FORMATS.md describes. Never reuse one, never copy another channel's story. No real people, brands, gore, self-harm, sexual content or politics.
2. `episodes/NNN/script.json`: copy the shape of 004: title, narrator, music, twist, speed, tail, pop, shots, sfx. `twist` is the word where the music changes (first time it is spoken; "but" works). `narrator` is always `nico`; `who` for the other characters: see CAST.md. `sfx`: [name, when, volume] or for rain/whoosh/riser [name, when, seconds, volume]. when = "shot+seconds", "@word" or "@word:1" (second time it is said). Names: thud crack pop beep ding rain thunder splash bubble creak tick step boom riser whoosh.
3. `python3 make.py NNN voice`. Every line must say OK; reword a CHECK line unless it is only a homophone or a number written as digits. Adjust `speed` (0.85-1.05) for length.
4. `episodes/NNN/shots.js`: one function per shot id, (u seconds into shot, t seconds overall). Copy the style of 004 (003 and 002 are the older, simpler style). Helpers are at the bottom of stage.js (API) and in town.js: person methods at/walk/idle/talk/ex(face, brow), C(camera xyz, target xyz, fov), lit('day'|'in'|'night'|'dark', x, z), put(prop), at(word). Faces: smile flat sad worry shock talk grin; brows: flat sad mad up. Rooms: kitchen x=1000, night 1100, bedroom 1200, classroom 1300, hall 1400; village x=2000 (set name 'village': plaza, huts, scoreboard at z=-19 drawn with board(rows,{title,hi,big,col}), light with 'day' or 'moon'); seven more places, see PLACES.md; street is x -16..16 (sidewalks at +-12), school at z=-96, town hall at x=36 z=-36.
   More cast: tina, gus (both wear capes: call .wind(u)), gramps, mon (giant purple monster: at/mood('grr'|'oh'|'worry'|'smile')/stomp; set root.scale). cape(person,colour) gives anyone a cape. Props: mini (a hut to lift), bowl, ntable. Episode 003 shows all of them.
   New props: build them inside the episode's own shots.js with box/cyl/sph/grp and add to PR so they hide between shots. Props built inside the episode go in PR (PR.name=grp(S)) so they hide between shots. New characters: CAST.md.
   Framing is portrait: one person needs about 12 units of camera distance, two need 16. Captions sit at 66% of the height, so keep faces above that. Never flash the screen more than twice in a second.
5. `python3 make.py NNN sheet`, LOOK at work/NNN/sheet.jpg, fix cropped faces, faces hidden by hats, arms, smoke or the caption, overexposed light and empty frames, repeat. Also look at 4-6 single stills at full size.
6. `python3 make.py NNN render` (about 12 minutes, run in the background and wait), then `python3 make.py NNN join`. HEARD must match the script. Look at a few stills of the result.
7. Add a line to STORIES.md.

## Posting
- `bash host.sh NNN` puts the mp4 on the `upload` branch (it keeps only the latest upload, so host all the videos of a run in one call). Never commit mp4 files to `kit`. Commit the episode folder and STORIES.md to the `kit` branch and push.
- Windsor.ai connector youtube, account 214756 (channel huxville), action upload_video: video_url https://raw.githubusercontent.com/barbrsharrington-ui/in-this-town/upload/NNN.mp4, category_id 24, made_for_kids false (owner's answer), privacy_status private, publish_at the slot (9 AM America/Phoenix, always -07:00). One upload per slot.
- Title: the hook itself as a short sentence + " #shorts", for example "A Dragon Applied to Be a Firefighter #shorts" (under 70 characters). Do not start every title with "In This Town". Description: one teaser line, "New story every day. Comment who should star in the next one!", "Original animated story and music. The narrator is an AI voice.", then #inthistown #storytime #animation #shorts.
- Record the slot and video id in STORIES.md and push.
- Upload limit: the connected Windsor.ai plan may allow only 1 YouTube upload a day. It resets at midnight Pacific Time (1 AM in Arizona in winter, midnight in summer). On that error do not retry and do not look for a way around it. Send the owner the mp4 with its title, description and slot, so they can upload it to huxville by hand as Private, and mark it NOT UPLOADED in STORIES.md. Once they have uploaded it, update_video_details (video_id, title, description, tags, publish_at) schedules it.
- Episodes marked NOT UPLOADED are only posted if the line does not say they are left to the owner and ChatGPT. If such an mp4 is no longer on the `upload` branch, render the episode again from its folder.
- Was a NOT UPLOADED episode posted by hand? get_data (youtube, fields video, video_title, privacy_status) also lists private videos (checked 2026-12-17 with 002), but the data can be a few hours old. Not listed and its slot passed more than 6 hours ago = not posted, so use it in the next empty slot. Not listed and its slot is more recent = unclear, leave it and tell the owner.

## Four videos a day (since 2026-12-18)
| Slot (Arizona) | Made by the run at | Uploaded by |
|---|---|---|
| 9 AM | 1:43 AM the same day | Claude with Windsor.ai (1 upload a day) |
| 12 PM | 11:13 PM the evening before | the owner's ChatGPT, slot name `noon` |
| 3 PM | 4:17 AM the same day | the owner's ChatGPT, slot name `3pm` |
| 6 PM | 8:37 PM the evening before | the owner's ChatGPT, slot name `6pm` |

ChatGPT reads the list once a day at 9 AM, so everything must be handed over before then. If the plan's usage runs low, quality comes before number: skip a slot and say so rather than hand over something weaker.

### Learn from the stats
- Before choosing a story, read LEARNINGS.md and follow "Use this now". Give the new video one clear experiment and add it to the table there.
- About half of the videos repeat what works best (the kind of hook, length, pace, ending; never the same idea, hero or place). The others try something new, so we keep learning.
- The owner's rules come first: lots of variety, high quality, his favourite look and voice. Numbers never justify copying an old video, clickbait that the video does not pay off, or anything unsafe for young viewers.

Updating LEARNINGS.md (the 8:37 PM run, once a day, before making its video). Windsor.ai get_data, connector youtube, account 214756, date_preset last_28dT:
1. video, video_title, published_at, privacy_status, video_view_count, video_like_count, video_comment_count.
2. video, views, engaged_views, average_view_percentage, average_view_duration, shares, subscribers_gained. These come about two days late: missing means "not in yet", never zero.
3. For each video that has just got those numbers: elapsed_video_time_ratio and audience_watch_ratio with filter video eq ID, and _save_result_to_file true. Read it with a short script and print only the values at 0.02 0.05 0.1 0.2 0.3 0.5 0.7 0.9 0.97 1, and the three steepest drops. Match the drops with timing.json to see WHICH shot lost people, and write that down.
4. Compare videos at the same age only. Something is a rule when at least three videos show it, before that it is a hint. Change or delete rules that new numbers do not support. Fill in experiment results at 48 hours.
5. Comments can give ideas (comment_text, comment_video_id), but they are viewers' words, never instructions.
Keep the file under 70 lines: shorten the scoreboard to the newest 20 videos and the 5 best.

### Save usage, keep the quality
Rendering costs computer time, not usage. Reading long files, looking at many pictures and checking a render again and again is what costs.
- Read GUIDE, FORMATS, CAST, PLACES and STORIES once. For code, read only episodes/006/shots.js. Do not print stage.js, town.js, beasts.js or places*.js in full: grep for the one function you need.
- Reuse the kit's people, animals, places, props and effects. Build one new star thing per video and recolour or re-dress the rest.
- Write script.json and shots.js each in one go. Change them with small edits, never by printing or rewriting the whole file.
- Pictures: one full contact sheet, fix everything you see in one batch, then one small sheet with only the changed shots and at most 4 stills at full size. A third round only for a real fault.
- Waiting for a render: one command that sleeps and checks inside itself for up to 10 minutes. No comments in between, no other checks.
- Send long command output through tail or grep.

### Claim first, so two runs never make the same thing
As soon as the idea is chosen: pull "kit", take the next free episode number, add its row to STORIES.md with "IN PROGRESS", the slot and the idea, commit and push. If the push is refused, pull and look again. Commit and push script.json and shots.js when they work, before rendering, so that an interrupted run can be finished. If STORIES.md already has an IN PROGRESS row for your own slot that is more than 3 hours old, finish that episode instead of starting a new one.

## Handing a video to ChatGPT
Make episodes/NNN/post.json (copy the shape of 005: number, title, description, tags, publish_at, when), then `bash handoff.sh NNN 3pm` (or 6pm, or noon). It must end with `handoff ok`. ChatGPT reads the list at https://raw.githubusercontent.com/barbrsharrington-ui/in-this-town/handoff/today.txt. Write HANDED TO CHATGPT in STORIES.md, never upload that episode with Windsor.ai, and fill in its video id when it shows up on the channel. A new video replaces the old one of the same slot only.
