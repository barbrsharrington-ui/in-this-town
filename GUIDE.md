# In This Town: how to make and post one episode
Format approved by the channel owner: keep this look, the hero's voice and the lo-fi music. Only the story changes.

## Once per workspace
`bash setup.sh` must end with `setup ok` (installs packages, the stock voices and the speech checker from npm/pip).

## Each episode NNN (next number after the highest folder in episodes/)
1. Read `STORIES.md` and `FORMATS.md`. Pick a type that differs from the last video, then write a NEW story as FORMATS.md describes. Never reuse one, never copy another channel's story. No real people, brands, gore, self-harm, sexual content or politics.
2. `episodes/NNN/script.json`: copy the shape of 002. `twist` is the word where the music changes (first time it is spoken; "but" works). `who`: hero (default), mom, dad, girl, old, mayor, monster. `sfx`: [name, when, volume] or for rain/whoosh/riser [name, when, seconds, volume]. when = "shot+seconds", "@word" or "@word:1" (second time it is said). Names: thud crack pop beep ding rain thunder splash bubble creak tick step boom riser whoosh.
3. `python3 make.py NNN voice`. Every line must say OK; reword a CHECK line unless it is only a homophone or a number written as digits. Adjust `speed` (0.85-1.05) for length.
4. `episodes/NNN/shots.js`: one function per shot id, (u seconds into shot, t seconds overall). Copy the style of 002 and 003. Helpers are at the bottom of stage.js (API) and in town.js: person methods at/walk/idle/talk/ex(face, brow), C(camera xyz, target xyz, fov), lit('day'|'in'|'night'|'dark', x, z), put(prop), at(word). Faces: smile flat sad worry shock talk grin; brows: flat sad mad up. Rooms: kitchen x=1000, night 1100, bedroom 1200, classroom 1300, hall 1400; village x=2000 (set name 'village': plaza, huts, scoreboard at z=-19 drawn with board(rows,{title,hi,big,col}), light with 'day' or 'moon'); seven more places, see PLACES.md; street is x -16..16 (sidewalks at +-12), school at z=-96, town hall at x=36 z=-36.
   More cast: tina, gus (both wear capes: call .wind(u)), gramps, mon (giant purple monster: at/mood('grr'|'oh'|'worry'|'smile')/stomp; set root.scale). cape(person,colour) gives anyone a cape. Props: mini (a hut to lift), bowl, ntable. Episode 003 shows all of them.
   New props: build them inside the episode's own shots.js with box/cyl/sph/grp and add to PR so they hide between shots. New characters: person(S,{...}) and push to all.
   Framing is portrait: one person needs about 12 units of camera distance, two need 16. Captions sit at 66% of the height, so keep faces above that. Never flash the screen more than twice in a second.
5. `python3 make.py NNN sheet`, LOOK at work/NNN/sheet.jpg, fix cropped faces, hidden faces and empty frames, repeat.
6. `python3 make.py NNN render` (about 8 minutes, run in the background and wait), then `python3 make.py NNN join`. HEARD must match the script. Look at a few stills of the result.
7. Add a line to STORIES.md.

## Posting
- `bash host.sh NNN` puts the mp4 on the `upload` branch (it keeps only the latest upload, so host all the videos of a run in one call). Never commit mp4 files to `kit`. Commit the episode folder and STORIES.md to the `kit` branch and push.
- Windsor.ai connector youtube, account 214756 (channel huxville), action upload_video: video_url https://raw.githubusercontent.com/barbrsharrington-ui/in-this-town/upload/NNN.mp4, category_id 24, made_for_kids false (owner's answer), privacy_status private, publish_at the slot (6 AM America/Phoenix, always -07:00; one video a day, ChatGPT posts the 9 AM, 12 PM, 3 PM and 6 PM ones). One upload per slot.
- Title: "In This Town, <hook> #shorts" (or "In This Village..." and so on, to match the opener) (under 70 characters). Description: one teaser line, "New story every day. Comment a rule for the next town!", "Original animated story and music. The narrator is an AI voice.", then #inthistown #storytime #animation #shorts.
- Record the slot and video id in STORIES.md and push.
- Upload limit: the connected Windsor.ai plan may allow only 1 YouTube upload a day. It resets at midnight Pacific Time (1 AM in Arizona in winter, midnight in summer). On that error do not retry and do not look for a way around it. Send the owner the mp4 with its title, description and slot, so they can upload it to huxville by hand as Private, and mark it NOT UPLOADED in STORIES.md. Once they have uploaded it, update_video_details (video_id, title, description, tags, publish_at) schedules it.
- Episodes marked NOT UPLOADED are only posted if the line does not say they are left to the owner and ChatGPT. If such an mp4 is no longer on the `upload` branch, render the episode again from its folder.
- Was a NOT UPLOADED episode posted by hand? get_data (youtube, fields video, video_title, privacy_status) also lists private videos (checked 2026-12-17 with 002), but the data can be a few hours old. Not listed and its slot passed more than 6 hours ago = not posted, so use it in the next empty slot. Not listed and its slot is more recent = unclear, leave it and tell the owner.
