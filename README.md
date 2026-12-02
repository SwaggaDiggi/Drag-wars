# DRAG WARS 3D — AYALON — interactive TikTok LIVE drag racing

## Setup
1. Install Node.js 18+.
2. In this folder, run `npm install`.
3. Run `node server.js YOUR_TIKTOK_USERNAME` while you're LIVE.
4. In TikTok LIVE Studio or OBS, add a Browser/Link source:
   - URL: `http://localhost:8080`
   - Size: 1080 × 1920
   - Keep hardware acceleration on.
5. **Streamer control (off-stream):** open `http://localhost:8080/control` on your phone or second screen.

**Without Node (TikFinity):** open `game.html?source=tikfinity`. Streamer mode then works only through the S panel inside the game.

**Test without going LIVE:** open `game.html?demo=1`, or press **D**. Buttons force every event: crash, spin-out, reverse, overshoot, fight, donuts, session, top-5 roll-in, stream goals, donors, showroom and sound.

**Settings:** everything is in the `CONFIG` block at the top of `game.html`. Car data is in `CARS`, tuning parts in `TUNING`, starter goals in `STARTER_STAGES`.

## How viewers play
- **Gift = buy a car for one race.** The gift's coins pick the car (see Car shop). Coins are spent after the race.
- **Queue:** first in, first out. A lone racer gets the House Bot after 12 s.
- **Gifts while waiting:** they add up and buy a better car.
- **Gifts during the roll-in or VS screen:** a **helicopter** flies away with the old car and brings the upgraded one. Once it lands, upgrades are **locked** and further gifts become nitro.
- **Gifts during the race = NITRO:**
  - 0.35 s of burn per coin, up to 12 s.
  - Power goes **up a step every 10 coins**: x1.35 at the start, +0.1 per 10 coins, maximum x3.0.
  - Top speed rises too.
- **Every 500 coins donated in total:** one free +1 car upgrade for your next race 🎟️.
- **TikTok Universe:** ✈️ a fighter jet, first in the queue, and a guaranteed win.
- **Likes:** every like adds 1 m to the race (402 m up to 1609 m). Likes between races go to the next race.
- **Comments:** the viewer's character jumps and the comment shows in a speech bubble.
- **Racers' comments:** when someone in the current race comments, it shows in a big speech bubble above their car (trash talk).

## Car shop (price per race, cheapest/slowest → most expensive/fastest)
| Lv | Car | Coins | Drive | Engine | Gearbox | Turbo |
|---|---|---|---|---|---|---|
| 1 | Opel Combo | 1 | FWD | Diesel 4 | 6MT / 8AT | ✓ |
| 2 | Citroën Berlingo | 2 | FWD | Diesel 4 | 6MT / 8AT | ✓ |
| 3 | Suzuki Baleno | 3 | FWD | 3-cyl | 5MT / 4AT | – |
| 4 | Peugeot 208 | 4 | FWD | 3-cyl | 6MT / 8AT | ✓ |
| 5 | Yamaha TMAX | 5 | RWD | Twin | CVT | – |
| 6 | Toyota Corolla | 7 | FWD | 4-cyl | CVT | – |
| 7 | Alfa Romeo 159 | 8 | FWD | 4-cyl | 6MT / 6AT | ✓ |
| 8 | Skoda Octavia RS | 10 | FWD | 4-cyl | 6MT / 7DCT | ✓ |
| 9 | Skoda Superb | 15 | AWD | 4-cyl | 7DCT | ✓ |
| 10 | Audi A3 | 20 | FWD | 4-cyl | 6MT / 7DCT | ✓ |
| 11 | Seat Leon Cupra | 25 | FWD | 4-cyl | 6MT / 7DCT | ✓ |
| 12 | BMW 3 Series | 30 | RWD | Inline-6 | 8AT | ✓ |
| 13 | Mercedes C-Class | 40 | RWD | 4-cyl | 9AT | ✓ |
| 14 | Toyota Land Cruiser | 45 | AWD | V6 | 10AT | ✓ |
| 15 | Mazda RX-7 Spirit R | 50 | RWD | Rotary | 5MT | ✓ |
| 16 | Super Lancer Evo | 75 | AWD | 4-cyl | 5MT / 6DCT | ✓ rally |
| 17 | Subaru WRX STI | 100 | AWD | Boxer 4 | 6MT | ✓ rally |
| 18 | Cupra Formentor VZ5 | 150 | AWD | 5-cyl | 7DCT | ✓ rally |
| 19 | Toyota Supra | 199 | RWD | Inline-6 | 6MT / 8AT | ✓ |
| 20 | BMW M2 | 250 | RWD | Inline-6 | 6MT / 8AT | ✓ |
| 21 | Suzuki GSX-R1000R | 300 | RWD | Inline-4 bike | 6-speed sequential | – |
| 22 | Mercedes G-Class G63 | 500 | AWD | V8 | 9AT | ✓ |
| 23 | Lamborghini Urus | 1000 | AWD | V8 | 8AT | ✓ |
| 24 | Lamborghini Huracán | 1500 | AWD | V10 | 7DCT | – |
| ✈️ | Fighter jet | TikTok Universe | — | Jet | — | — |

When a car offers both a manual and an automatic, each race picks one at random.

## Tuning (unlocked by a viewer's total donations, used on every car they race)
| Coins | Part | Effect |
|---|---|---|
| 20 | 🛞 Sport tires | More launch grip |
| 50 | 💨 Cold air intake | +3% power |
| 100 | 🔊 Sport exhaust | +3% power, louder, bigger backfires |
| 200 | 💻 ECU stage 1 | +10% power |
| 350 | 🪶 Weight reduction | -7% weight |
| 500 | 🪽 Rear wing | Downforce: more grip, half the chance of a spin-out (the wing is visible on the car) |
| 650 | 💥 Anti-lag (rally cars: Evo, STI, Formentor) | Keeps boost through shifts and launches, with constant bangs and flames |
| 800 | 🌀 Big turbo | +15% power, more turbo lag, turbo whistle on any car |
| 1200 | 🏁 Drag slicks | Much more launch grip |
| 2000 | ⚙️ ECU stage 3 | +15% power, higher top speed |
| 3000 | 🧪 Nitrous kit | Nitro 25% stronger |

## Viewer looks (total donated, saved between streams)
| Coins | Look |
|---|---|
| 1 | 🧢 Cap |
| 30 | 😎 Shades |
| 100 | 🤙 Leather jacket and foam finger |
| 300 | 🎩 Top hat, gold chain, flag |
| 1000 | 👑 Crown, cape, gold name tag |
| 2000 | 🤖 Robot |
| 5000 | 🚀 Jetpack robot that flies with the camera, in a superman pose above 100 km/h |

Every viewer has their own random spot at the roadside, with a different distance from the road, facing and idle pose: hands on hips, arms crossed, pointing, hand raised. Some film with their phones and fire the flash as the cars pass.

## Starter upgrades (everyone's donations together, per stream day)
| Stream coins | Starter |
|---|---|
| 0 | Starter girl with checkered flags (READY, SET, GO) |
| 1,000 | 💡 LED-jacket starter |
| 2,500 | 🔥 Flaming flags |
| 5,000 | 🦖 Dinosaur starter that roars on GO |
| 10,000 | 🤖 Giant robot starter that stomps off the road after GO |
| 20,000 | 🌈 Starter girl returns, plus neon along the whole Ayalon |

## Race flow and events
- **Roll-in:** the cars drive up to the line.
- **Top-5 show:** if a driver is in the top 5, there are pyro flames, fireworks, a fanfare and a "TOP 5 ARRIVAL" banner. If both drivers are top 5, both get the show.
- **Overshoot (8%):** a car rolls past the start line and backs up.
- **VS screen:** the camera circles the cars. RWD cars do burnouts, there are revs and backfires, and anti-lag cars bang.
- **Launch:** wheelspin and skid marks depend on FWD/RWD/AWD. RWD cars fishtail and bikes wheelie.
- **Gearboxes:**

| Gearbox | How it behaves |
|---|---|
| Manual | Slow shifts, more wheelspin, 3% chance of a missed shift |
| Automatic | Smooth shifts |
| DCT | Lightning-fast shifts |
| CVT | No shifts, holds the revs |
| Sequential (bike) | Very fast shifts |

- **Turbo:** boost builds with RPM (turbo lag) and drops on shifts with a "pssh". At the finish near the camera there's a blow-off flutter. A boost gauge shows on screen.
- **Engine sound:** every engine type sounds different: 3-cyl, 4-cyl, boxer rumble, 5-cyl, inline-6, V6, V8 burble, V10 scream, rotary, diesel, CVT scooter, superbike, jet.
- **Reverse start (3%):** a driver selects reverse and misses the launch.
- **Spin-out (4%):** if the cars are close, they **crash**. Both drivers get out and either 🤝 shake hands (+1 win each) or 🥊 fight (-1 win each). Two tow trucks come.
- **Breakdown (2.5%):** the race stops immediately and the other driver wins. The sad driver walks back to the crowd under "build a better engine next time....", then a tow truck comes.
- **After a normal race:** 12% chance of a driver fight.
- **Victory donuts:** if the winner gifted more than 100 coins during the race. The car pivots on its front wheels and leaves smoke and skid rings.
- **DONUT SESSION:** every 10 wins.
  - Likes add donuts (10 likes = 1 donut) and so do gifts (10 coins = 1 donut).
  - Gifters join the session in their own car.
  - There are fireworks the whole time.
- **Win markers:** a roof number with each driver's win count, and the #1 driver's car is gold with neon.
- **When nothing is happening:** parked cars with drivers calling out to viewers ("Race me!", "Send a 🌹…").

## Streamer mode
- **Getting in:** open `http://localhost:8080/control` on your phone or PC, off-stream (or press **S** in the game). Pick any car and press Join.
- **Racing:** pick your opponent from NEXT UP. Your race runs right after the current one, and you can race again by picking another opponent.
- **Your name:** set it on the control page or with `?name=YourName`.
- **Use a car close to my opponent's:** you get a car one level below, the same, or one level above theirs.
- **Random result (50/50):** your race is a coin flip. The cars are nudged during the race so the drawn winner takes it.
- **Talk trash:** type on the control page and your text shows above your car.

## Scenery
- **The road:** the Ayalon highway in Tel Aviv, with the Israel Railways line and trains at 100 km/h, traffic on the opposite side, Hebrew/English exit signs and named bridges.
- **Around it:** sound walls, palms, and a sunset skyline with the Azrieli towers.


## Real 3D car models (.glb)
Put `models/<carId>.glb` files in the `models` folder (see `models/README.txt`) and run through `server.js`.
Each model is auto-rotated to face forward, scaled to the real car length, put on the ground, painted with the car's colour (gold for #1),
and its wheels spin. Cars without a model keep the built-in look. Car ids are in FEATURES.md.

## Rendering
- All lights (tail/brake/reverse lights, headlights, nitro & backfire glow, tow-truck beacons, street lamps, neon, phone flashes, pyro) are real 3D glows now — hidden correctly behind cars, people, walls and bridges.
- Filmic (ACES-style) tone mapping, clear-coat paint highlight.


## "Failed to retrieve Room ID"
TikTok sometimes blocks the automatic room lookup. While you are LIVE:
1. Open `https://www.tiktok.com/@<you>/live` in your browser, press **Ctrl+U** (view source), **Ctrl+F** and search `roomId`.
2. Copy the long number after it, e.g. `"roomId":"7438123456789012345"`.
3. Start the server with it: `node server.js <you> 7438123456789012345`
The room id changes every time you go live.

## Plan B: tik.tools (if TikTok blocks the room lookup)
If the normal connection can't find your room twice, the server switches by itself to the tik.tools hosted service,
which finds your LIVE for you (no room id, no Euler key). It starts on their free demo key.
Force it:  `node server.js <you> --tiktools`.  Own free key (higher limits): `set TIKTOOLS_KEY=tk_...` first.


## Plan C: TikFinity (free desktop app)
1. Install TikFinity (tikfinity.zerody.one), log in with TikTok, go LIVE so TikFinity shows your events.
2. `node server.js <you> --tikfinity`
The server reads gifts/likes/comments from TikFinity's local event socket (`ws://localhost:21213/`; change with `set TIKFINITY_URL=...`).
