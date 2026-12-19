# Cast, voices, music, effects
Use any name from `cast` in shots.js (built only when you ask for it): `const {goose,moose,zuri}=cast`. Line-up pictures: `python3 make.py cast sheet 1 3 5 7 ...`

## People (methods: at idle walk run talk ex look wave point cheer think hips arms hold scared sit)
| Name | Who | Name | Who |
|---|---|---|---|
| zuri | girl, big afro, star shirt, backpack | kai | spiky hair, striped teal shirt |
| pip | tiny freckled kid, orange curls | rosa | girl with braids |
| moose | huge bearded lumberjack | dot | small stern granny, purple |
| slim | tall thin man, top hat | chef | round chef, moustache |
| knight, king, queen, wizard | castle folk | pirate, viking, ninja | adventurers |
| diver, astro | diver, astronaut | detective, nerdy | clue hunters |
| rocker, gamer, hoodie | mohawk, headset, dark hood | farmer, coach, nan | dungarees, track suit, apron |
| twinA, twinB | twins, blue and red hat | skelly, vamp | spooky |
| hero, mom, pa, teach, mayor, k1-k3, tina, gus, gramps ... | the old cast | mon, yeti, swamp | giants, see episode 003 |
New person in one line: `person(S,{shirt,pants,hair,skin,style,hat,hc,gear:[],pattern,pc,w,h,head,freck,lash,glasses,stache,patch})` then `all.push(it)`.
style: messy short long bun pony bald afro spiky mohawk bob braids curly none. hat: cap beanie crown wizard chef pirate helmet viking space ninja hood headset top party. gear: backpack apron armor beard scarf belt robe tank. pattern: stripes bars check dots stars. w/h = width and height (0.65 kid to 1.35 giant).
## Animals and creatures (same methods; birds and dragons also flap)
goose chicken duck penguin owl crow · cat blackcat dog fox raccoon goat pig bear · robo rusty (robots) · slime pinkslime ghost · alien bluealien · dragon reddragon
Recolour one: `BE.critter(S,{fur,belly,ears:'cat|flop|round|side',tail:'long|bushy|curl|stub',horns,mask,s})`, `BE.bird`, `BE.robot`, `BE.blob`, `BE.alien`, `BE.dragon`. `all.push(it)`. Animals are short: put the camera lower and closer.
## Faces: ex(kind, brow)
smile flat sad worry shock talk grin laugh angry cry sus sleepy smug wow; brow flat sad mad up. `look(x,y)` turns the eyes (-1..1), call it before ex. `talk(u)` moves the mouth with the real voice, so use it on whoever is speaking in that shot.
## Voices ("narrator" in script.json, or "who" on a line)
The narrator is always `nico` (voice of 006, owner's choice). The rest are for other characters:
hero (the first male narrator), teen, calm, deep, dad, mayor, pirate, old (men) · zoe, lady, girl, mom, queen, granny (women) · kid, tiny · goose, robot, alien, ghost, radio, giant, monster. Everyone but the narrator gets their own caption colour.
## Music ("music" in script.json)
lofi, bouncy, sneaky, spooky, epic, space, desert. The tune is different for every episode number.
## New sounds
honk boing sparkle fail knock gong laser magic, and with a length like rain: drumroll cheer
## Effects (FX, call every frame they should show) and camera
FX.flame(t,x,y,z,yaw,len,pitch,width) · FX.blaze(t,x,y,z,size) · FX.smoke · FX.sparkle · FX.confetti · FX.hearts · FX.ice(x,y,z,w,h,d)
shake(u,when,strength) for hits · cut(u) whip-pan at the start of a shot · post.grade(contrast,saturation,lift) · post.blur(0..1.5) background blur · "pop":[words] in script.json makes those caption words yellow
- FX.sneeze(k,x,y,z,yaw,len,w) cloud, k = seconds since it started · FX.ring(k,x,y,z,r) shock ring
- script.json: "big":1.5 on a line = big caption, "sp":0.7 = slower line, "mute":[[from,to]] = music drops out, "music2":[[mood,from,to]] = other music for a part. shots.js may return over:{id(g,u,W,H)} to draw text on top (end card in 005)
- More sounds: inhale sneeze megasneeze stamp quack scratch. More voices: pickle, baron
## The 2026-12-17 upgrade (use it)
- People have elbows, knees, hands, noses, ears and 3D brows. Elbows and knees follow the arm and leg by themselves; `bend(left,right)` sets the elbows by hand (0 = straight, 1.3 = folded). Call it when a raised fist would hide a face.
- `iris:0..4` on a person = brown, blue, green, violet, amber eyes. `look(x,y)` takes quarter steps.
- `roll(r)` tilts the camera (0.05-0.09), good for villains.
- In shots.js return `life:1` so townspeople walk on the pavements of the town set, and `quiet:[shot ids]` where the street must be empty. Return `mb:{id:2..4}` for motion blur in fast shots (costs render time).
- The town is x -7..7 road, kerb things at 8-10, trees 13, houses 19, town hall at x=27 z=-36, bunting at z -14, -27, -58.
- More sounds (007): breath (slow giant breathing), alarm (clock bells), crow (cock-a-doodle-doo). Gary the rooster, Dennis the owl guard and Keith the school bell are built in episodes/007/shots.js; copy them from there.
- PL.motes only works in the door field. For drifting bits elsewhere copy `mot`/`motes` from episodes/007/shots.js.
- Built in episodes/008/shots.js, copy from there: Brenda the spotted cow, Linda the raccoon lawyer (suit, gold glasses, full cheeks, glowing tummy), the tiny judge with wig and giant gavel, the prosecutor, newspaper, barn, red wagon, beach umbrella, night light. `gallop(u)` makes a four-legged animal run. PL.light is a free point light for any place (position, intensity).
- Built in episodes/009/shots.js, copy from there: Grandma Olga (bun, glasses, crook in her hand, knitting needles), Barry the hedgehog, the tidy mayor (normal, in underpants, and in a sweater without armholes), lint roller, telescope, kite, bench.
- Built in episodes/010/shots.js, copy from there: Kevin the penguin (swim ring, straw hat, sunglasses, white face), Monday the snail (stalk eyes with lids), Uncle Pete, coin made of pans, gold false teeth, suitcase, beach brochure, crowbars and shovels, beach umbrella and ball, raisins, splash.
