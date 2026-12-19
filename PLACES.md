# Places
Set name goes in `sets` in shots.js, for example `sets:{hook:'city'}`. `const X=PX.city` gives the centre; stand people near (X+dx, 0, 0..6) facing +z and put the camera at about z=16..26. Pass PX and PL in from the API. `episodes/places/shots.js` is a working tour of every outdoor place (`python3 make.py places sheet 0.5 1.5 ...`).

| Set | What is there | Light |
|---|---|---|
| out (no name needed) | the town: street, houses, school, town hall | day, moon |
| village (VX) | plaza, huts, well, woods, scoreboard | day, moon |
| city | road with crossing at z=-2, towers; pizza and book shops on the left pavement (x=-17), arcade and donuts on the right, traffic lights, cars | noon, day, moon |
| island | beach, palms, hut, sailboat, open treasure chest at (6.6,-4), sea, volcano | noon, day, moon |
| snow | cabins, pines, frozen pond at (-9,-9), snowman at (8.5,-3); call PL.snowfall(u) | snow, moon |
| moonbase | craters, domes, rocket at (8.5,-6), planet and stars | space |
| camp | tents, campfire at (0,-1.5), log seats, lake, forest; call PL.flicker(u) | moon, day |
| castle | courtyard, throne at z=-19 on a red carpet, towers, gate, banners | day, moon |
| park | ferris wheel, coaster, popcorn, prizes, tickets and ice cream stalls, balloons; call PL.spin(u) | noon, day, moon |
| firehouse | fire station with sign, yard, road behind the camera; PL.truck(x,z,ry,u) moves the truck, PL.frost(true,u) covers all in snow and ice, PL.fireSign('TEXT') changes the sign | noon, storm, dusk, moon |
| ship | deck of a pirate ship, mast, striped sail, wheel, cannons; call PL.sail(u) | noon, dusk, moon |
| reef | sea floor with coral, kelp, fish, stone arch; call PL.swim(u) | sea |
| desert | western street: saloon, bank, jail, store, cacti; call PL.tumble(u) | day, noon, dusk, moon |
| door | field with a giant ten-storey door; PL.swing(angle), PL.vines(0..64), PL.other.visible (town behind it), PL.beam, PL.door2, PL.bell, PL.stall, PL.leaf.visible=false to film from inside the door | vivid, gold, deep, storm |
| hill | small town at the foot of a patchwork hill that is a sleeping giant, alarm-clock tower on a night table at (-12.5,-18), shoe-shaped library at (15,-24). PL.breathe(u,strength) every frame, PL.roll(0..1) leans it over the town, PL.trees(up,curl,u) five pines that are fingers, PL.ring(u,on) shakes the clock, PL.button, PL.awake() swaps the hill for the sitting giant: PL.giant.position.y (-40 = only the head shows, 0 = sits), PL.head2 .lids(l,r) .look(x,y) .brow(angle,up) .jaw(0..1), PL.arms | gold, vivid, deep, storm, moon |
| wool | knitted village (places6.js): school, 8 houses, mountain, 3 towers, pom-pom trees, plaza, washing label. Everything comes undone stitch by stitch: PL.houses[i].show(0..1), PL.school.show, PL.mount.show (0 = gone, 1 = whole), .tip(k) = where the yarn hangs. PL.wool.rotation.y = 0, PI, PI/2 or -PI/2 turns the village for a new background (copy rot() and cull() from episodes/009/shots.js). PL.yarn(id,points,r,colour) draws a thread for this frame, PL.knit() knits any new shape, PL.pom(), PL.ball(), PL.mkSock(), PL.hole (torn sky), PL.piles (balls of wool), PL.sleeves, PL.mpom. Knitted skies: after lit() set sky.material.map=PL.ksky.day, .dusk or .night | vivid, gold, deep |
| laundry | a dryer with a round window; PL.mini is a sweater with the whole village on it, PL.drumMesh turns, PL.knob, light with PL.light | in |
| machine | desert town (places7.js) with a vending machine as big as a tower: front at z=-38, window cells PL.cell(col,row), PL.items and PL.coils (cone, raisin, ...), PL.flap, coin slot at x=18.9 with a ramp, two buttons PL.press('cone'/'raisin',on), screen face PL.face('smug/flat/shock/happy/think',mouth 0..3,text,look). The town square (radius 8, at 0,0,0) is a coin: PL.dust({k,wipe,off}) uncovers the gold, PL.line(k) is the snail's path, PL.roll(x,z,turn) rolls it, PL.coin.visible=false with PL.water(u) shows the pool under it. PL.flags = bunting | vivid, gold, deep |
| court | courtroom (places5.js): judge's bench with top at y=8.2, judge stands on books at (0, 9.5, -5.9), dock at (0, 1.3, 3.6), desks with tops at y=2.45 at x=+-5.6 z=5.5, jury seats in PL.seats [x,y,z,ry], the lamp is the moon: PL.lampG, PL.shade, PL.moonA (whole), PL.moonB (bitten), PL.glow(1) lights the room every frame. PL.mkMoon(group,radius,PL.BITES) makes a moon anywhere | in |
| kitchen, night, bedroom, classroom, hall | indoor rooms at x=1000, 1100, 1200, 1300, 1400 | in, night, dark |

New place: add a block to places.js the same way (own x, at least 1000 from the others), add its x to PX, draw it, look at it, then add a row here.
