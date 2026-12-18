<div align="center">

<img src="docs/cover.gif" alt="an enormous roar, a can that says SCAREDY, four fears knocking each other off the screen, a paper wall being ripped down to a tiger, and a box of cans that should not have been shaken" width="100%">

# SCAREDY 겁쟁이

**an energy drink for people who are afraid of everything.**

euljiro · seoul · south korea

`HTML` · `CSS` · `vanilla JS` · `GSAP` · `Lenis` · `three.js` · `Canvas` · `hand-written physics` · no build step

[the idea](#the-idea) · [the cans](#the-cans) · [the look](#the-look) · [the motion](#the-motion) · [the pages](#the-pages) · [things to find](#things-to-find) · [run it](#run-it) · [structure](#structure) · [credits](#credits)

</div>

---

## the idea

Energy drinks are all brave. Claws, lightning, a man jumping off something.

**SCAREDY** is the other one. The cold second before you press send, with your heart going and your hands going and everything suddenly very awake, is the strongest energy drink in the world, and you make it yourself. We canned that second.

> *fear is free energy.*

It's made in Euljiro, the old printing district of Seoul, with the help of a tiger. Korean folk painters loved a big, cross-eyed, slightly stupid tiger with a magpie in the tree laughing at him: he was supposed to keep evil away from the house. This is him. Three hundred kilos, seven-centimetre teeth, never used them.

> The drink, the shop and the tiger are invented. Euljiro, its print shops and the tiger with the magpie are real.

concept, design & code by **ghostly.grl ♥**

---

## the cans

Every flavour is a fear, and every fear has its own tiger, its own colour and its own heart rate.

| | can | tastes like | best at | caffeine |
|---|---|---|---|---|
| 🟠 | **monday** 월요일 | blood orange · chilli | 07:00, sunday night at the latest | 80 mg |
| 🟢 | **unknown caller** 모르는 번호 | yuzu · green tea | whenever you are holding the phone | 100 mg |
| 🟣 | **we need to talk** 우리 얘기 좀 해 | green plum · ginger | twenty minutes after "hey" | 120 mg |
| 🔵 | **seen 23:41** 읽씹 | black grape · sea salt | 23:42, 23:43, 23:44 | 140 mg |

<img src="docs/cans.jpg" alt="the violet can in front of WE NEED TO TALK in letters as tall as the screen" width="100%">

They are real 3D. The label is drawn on a canvas and wrapped round the can, so it can also print **your** fear.

---

## the look

Black, and five colours that shout because they're nervous.

| | | where |
|---|---|---|
| black | `#0a0809` | the night, the ink, the outlines |
| violet | `#5a1fff` | the tiger's fur, the door, the receipt |
| lilac | `#b65cff` | the name, the street with the posters |
| pink | `#ff2e9a` | the fridge, the magpie, the panic |
| orange | `#ff6408` | monday, the box |
| lime | `#d7ff1e` | everything that has to be read right now |

| type | for |
|---|---|
| **Anybody** | the name. it's a variable font, so every letter is a different width |
| **Sofia Sans Extra Condensed** | headlines as tall as the screen, and everything else |
| **Black Han Sans** | Korean, loud |
| **East Sea Dokdo** | what he writes by hand, quietly |

## the motion

Nothing on this site is calm. Everything that moves is something a scared animal does.

- **flinching**: letters near the pointer make themselves small, the footer ducks, buttons run away
- **hair on end**: the tiger's section is covered in fur that stands up where you touch it
- **claws**: colours don't fade into each other, they get torn
- **the pulse** in the header goes from 72 to 168 bpm the further down you scroll
- **the cursor** is a star with the shakes

---

## the pages

| | page | in one line |
|---|---|---|
| 01 | [`index.html`](index.html) | the home: an enormous roar, then an apology |
| 02 | [`fears.html`](fears.html) | four fears you can press, and regret |
| 03 | [`the-tiger.html`](the-tiger.html) | him, if you can find him |
| 04 | [`the-wall.html`](the-wall.html) | posters to rip, turn round and print |
| 05 | [`find-us.html`](find-us.html) | a walk in the dark to a fridge |
| 06 | [`box.html`](box.html) | your cans. don't shake them |

### 01 · home

<img src="docs/home.jpg" alt="the home: the orange monday can in front of rows and rows of the name, half of them out of focus" width="100%">

| screen | what happens |
|---|---|
| loader | **어흥**, as big as the screen. then, very small, "…sorry." |
| hero | the name over and over, half of it out of focus. the letters shrink away from you |
| the label | scroll and the label unrolls from behind the can |
| four fears | each can knocks the last one out. every word misbehaves its own way |
| side effects | the lines don't want to come in. the photos push them |
| the tiger | a **boo** button. press it and see who jumps |
| printed downstairs | posters from the print shop. drag them |
| your fear | type it, and it's printed on a can |
| the fridge | the light stutters on, with the time in Seoul |

### 02 · the fears

<img src="docs/fears.jpg" alt="pick your fear: four tigers on four colours" width="100%">

| screen | what happens |
|---|---|
| pick your fear | four tigers. they turn the other way when you look at them |
| monday | a snooze button. every nine minutes the word gets taller, until it's tuesday (it isn't) |
| unknown caller | the answer button runs away, then gives up. four different people were calling |
| we need to talk | a chat you can answer. they type, stop, and type again |
| seen 23:41 | send another one. and another one. everything you said gets smaller |
| how fast is yours? | four heartbeats, one per can, each at its own speed |

### 03 · the tiger

<img src="docs/the-tiger.jpg" alt="a closer look: the tiger's face fills the screen, with THE LOOK written across it" width="100%">

| screen | what happens |
|---|---|
| nobody here | he hides behind the letters and runs to another corner when you get close. find him five times and he comes out |
| a closer look | the camera goes in on the drawing: the look, the teeth, the claws, the tail |
| the magpie | click her. she laughs, and he gets smaller every time |
| a quiet day | his day, hour by hour, already open on what he's doing right now in Seoul |
| the stairs | the light is off and you have a torch. or you could just turn it on |

### 04 · the wall

<img src="docs/the-wall.jpg" alt="a lilac wall of taped posters: YOU FIRST, MONDAY AGAIN, HE BITES (HIS NAILS), OPENING HOURS" width="100%">

| screen | what happens |
|---|---|
| seven sheets | THE WALL is seven sheets of paper. rip them: there's RUN AWAY, then NOTHING, then him |
| the street | scroll and you walk along the posters. turn one round to read what he wrote on the back |
| the press | two lines, a drawing, two inks. it prints one ink at a time, goes up on the wall, and you can take the png home |

### 05 · find us

<img src="docs/find-us.jpg" alt="the fridge, open: four cans standing on a shelf in front of big violet letters" width="100%">

| screen | what happens |
|---|---|
| the fridge | the whole screen is a fridge door. open it and four cans pretend to be a shelf |
| the walk | from exit 11 to the fridge, in the dark, at your own speed. those were cats |
| how scared do you want to be? | one slider, six fridges, from the easy one to the one under his desk. the hours follow Seoul time |
| the door | knock three times, say who you are, then say it again |

### 06 · box

<img src="docs/box.jpg" alt="an open box full of cans tumbling in, under DON'T SHAKE IT. pressure: 0%" width="100%">

| screen | what happens |
|---|---|
| don't shake it | your cans are really in there, with real weight. shake the box and the pressure goes up. at 100% it goes everywhere |
| the receipt | it prints itself. all four fears together cost less |
| how should it arrive? | leave it and run, knock softly, or hide it for me |
| send | hold the button down for as long as the cold second lasts. let go and it waits for you |

The shop never asks for a name, an address or a card, and it says so at the end.

### in your pocket

<img src="docs/phone.jpg" alt="six pages on a phone: the home, monday, the tiger, the press, the fridge and the box" width="100%">

Every page is rebuilt for a phone, not squeezed into it.

---

## things to find

- leave the tab. it notices
- ↑ ↑ ↓ ↓ ← → ← → b a
- open the console. he's in there too
- on the walk, turn back
- say boo, then come back another day. he's been counting
- every can on the fears page can be dragged round, to read the back

---

## run it

Open `index.html` with a double click. That's it: no build, no install. You need to be online, because fonts and libraries come from a CDN.

Or with a local server:

```bash
python3 -m http.server 8000
```

With `prefers-reduced-motion` on, the shaking stops and everything is still there. What's in your box stays in your browser (`localStorage`) and goes nowhere.

## structure

```
index.html  fears.html  the-tiger.html  the-wall.html  find-us.html  box.html

css/
  style.css          shared: colours, type, header, footer, cursor, posters
  home.css  fears.css  tiger.css  wall.css  find.css  box.css

js/
  main.js            shared: the fears, the box, the pulse, the cursor, seoul time
  cans.js            the 3D cans and the label printed on them
  home.js  fears.js  tiger.js  wall.js  find.js  box.js
  logos.js  ink.js   the drawings, packed so they work with a double click

img/                 HOME  CANS  TIGER  WALL  FIND  BOX
docs/                the pictures in this readme
tools/logos.py       packs the drawings again if you change one (needs Pillow)
```

### change an image

Keep the same name and the same folder and it appears by itself: `.jpg`, `.png` and `.webp` all work. If you change a tiger in `img/CANS` or a drawing in `img/WALL` or `img/TIGER`, run `python3 tools/logos.py` too, so the cans and the press get the new one.

| folder | photos | drawings |
|---|---|---|
| `HOME` | four side effects, the fridge | |
| `CANS` | | the four tigers on the cans |
| `TIGER` | the shop at night | the magpie |
| `WALL` | hold, dance, run, hide | the big tiger, lost, nails |
| `FIND` | four fridges around Seoul | |
| `BOX` | run, knock, plant | the tiger in the parcel |

---

## credits

- [GSAP](https://gsap.com) + ScrollTrigger, [Lenis](https://lenis.darkroom.engineering), [three.js](https://threejs.org)
- type from [Google Fonts](https://fonts.google.com): Anybody, Sofia Sans Extra Condensed, Black Han Sans, East Sea Dokdo
- the tiger and the magpie: *hojakdo* 호작도, the Korean folk paintings where she has always been right

<div align="center">

**fear is free energy.**

concept, design & code by **ghostly.grl ♥**

</div>
