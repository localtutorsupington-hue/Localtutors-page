# BouReg ad pack: leaks, solar, security

Three ad ideas from the "Ad ideas" note, in Afrikaans and English. Round 1 made each idea three ways:

| Idea | Note ad | Chat ad | Two-people video |
|---|---|---|---|
| What a leak actually costs you | `out/note-leak-af.png`, `out/note-leak-en.png` | `out/chat-leak-af.png`, `out/chat-leak-en.png` | `out/video-leak-af.mp4`, `out/video-leak-en.mp4` |
| How much people with solar actually save | `out/note-solar-af.png`, `out/note-solar-en.png` | `out/chat-solar-af.png`, `out/chat-solar-en.png` | `out/video-solar-af.mp4`, `out/video-solar-en.mp4` |
| Security system vs. a break-in | `out/note-security-af.png`, `out/note-security-en.png` | `out/chat-security-af.png`, `out/chat-security-en.png` | `out/video-security-af.mp4`, `out/video-security-en.mp4` |

- Stills are 1080 x 1350 (4:5, the best size for the Facebook and Instagram feed).
- Videos are 1080 x 1920 (9:16, for Reels, Stories and TikTok), 24 fps, 23 to 34 seconds, with voices.
- The chat ad uses the meme from the note: she sends panicked messages, he replies calmly ("Ek was net 10 min in die stort 😂"), then he has already sorted it out with a BouReg vakman.

## More formats (round 2)

For each of the 3 ideas, in Afrikaans and English:

| Format | Files | Size |
|---|---|---|
| Messenger-style chat (with a "Replied to you" quote) | `out/more/messenger-<idea>-<lang>.png` | 1080 x 1350 |
| Notification trick, 2-slide carousel ("Jou geld 💸: Baby kom asseblief terug, ek mis jou") | `out/more/notify-<idea>-<lang>-1.png` and `-2.png` | 1080 x 1350 |
| Lifestyle ad ("Beskerm die mense vir wie jy lief is") | `out/more/life-<idea>-<lang>.png` | 1080 x 1350 |
| Narrated slideshow video | `out/slides-<idea>-<lang>.mp4` | 1080 x 1920 |
| 5 second looping GIF | `out/gif-<idea>-<lang>.gif` | 600 x 600 |

Contractor outreach: one "We're looking for 2 ..." recruitment post per niche, in Afrikaans and English: `out/more/recruit-<niche>-<lang>.png` (plumbing, building, electrical, outdoor, roofing). They send people to the free sign-up page.

Realistic 30 second UGC videos and realistic lifestyle photos can't be generated here. `PROMPTS.md` has ready-to-paste prompts for Google Veo 3 (video) and ChatGPT or Gemini (photos).

## Voices

The two-people videos and the slideshows now have voices, made with **HyperFrames'** local voice model (Kokoro-82M, which `npx hyperframes tts` downloads). The slideshows and GIFs are rendered with `npx hyperframes render`.

- The model has no Afrikaans voice. The Afrikaans videos use its British English voices with Afrikaans pronunciation, so they sound like an English speaker reading Afrikaans. Listen before you use them; the English versions sound more natural.
- For a real Afrikaans voice, record a person over the video (the scripts are below), or use the Veo 3 prompts.

## Check the numbers before you run the ads

Every figure is hedged ("tot", "omtrent", "dikwels") and comes from the sources below, but prices move. Before spending money on these ads, ask one of your own plumbers, solar installers and alarm installers in Bloemfontein to confirm the ranges.

- The R500 a month leak figure assumes 13 000 litres at Mangaung's 2025/26 rate of about R39 per kilolitre (incl. VAT). A smaller leak costs less. "Tot" (up to) matters here.
- R13 a day is R400 a month divided by 30.
- Solar savings depend on the house, the system and the tariff. The ranges are national averages.

---

## Research: pain points per idea

### 1. What a leak actually costs you

**The facts**
- A leaking toilet can waste roughly 2 600 to 13 000 litres a month. A dripping tap wastes 15 to 90 litres a day. (City of Cape Town, DWS)
- Mangaung water for 2025/26 is about R34.23 per kilolitre excl. VAT (about R39.36 incl.) for the first 60 kL. So 13 000 litres is about R500 a month, or R6 000 a year.
- A burst geyser usually costs R5 000 to R8 000 to replace, and up to R9 000 to R12 000 for bigger units or harder installs. Insurance excess is often R2 500 to R5 000, and claims can be rejected without a valid plumbing certificate (COC). (Kandua, Private Property, Energybee)
- Fixing a running toilet is usually a few hundred rand. (Kandua)

**Pain points that hurt**
- The shock of a water bill that suddenly doubled, with no idea why.
- Hidden leaks: you can't see them, but you pay for them every month.
- Damp walls, mould, lifting tiles and swollen cupboards.
- A geyser that bursts at night or on a weekend, with water through the ceiling.
- Plumbers who don't pitch, or don't answer.
- Arguing at home about "who is using all the water".

**Angle used:** the doubled water bill and "it's just the two of us", flipped into a joke ("I was only in the shower for 10 minutes") and a hero moment (he already booked a BouReg plumber).

### 2. How much people with solar actually save

**The facts**
- A 5 kW home system costs about R75 000 to R95 000 installed. (Energybee, Briefly)
- It saves roughly R1 500 to R3 000 a month, depending on use and tariff, and typically pays for itself in 4 to 7 years. (Energybee, BizNews)
- Eskom's municipal bulk tariff went up 11.32% in July 2025, and municipal electricity prices keep rising. (Eskom)

**Pain points that hurt**
- An electricity bill that goes up every year.
- Power cuts: food spoiling in the freezer, kids doing homework by torchlight, no Wi-Fi, no TV.
- Not knowing who to trust: fly-by-night installers and systems that don't work.
- The big upfront price, and not knowing if it really pays off.

**Angle used:** the power is off again (freezer, homework), but the kitchen lights are on because he put in solar. Then the saving: R1 500 to R3 000 a month.

### 3. Security system vs. a break-in

**The facts**
- An alarm with monitoring is about R400 a month (usually R300 to R600). Armed response is R400 to R1 000 a month. A full alarm install is about R6 000 to R12 500. (ProCompare, Kandua, home security calculator)
- Some insurers give a discount (around 8% in one estimate) for a monitored alarm.
- The most stolen items are TVs, decoders, laptops, cameras and jewellery. Break-ins jump around December. (BusinessTech, crime warning)
- Most households are under-insured, often by a lot, so the excess and the shortfall come out of your pocket. (Fin24)
- Stats SA's Victims of Crime survey estimates well over a million housebreakings a year. (Stats SA)

**Pain points that hurt**
- Fear at night, especially when he is away and she is alone with the kids.
- Hearing a noise and not knowing if it is real.
- Police that take long to come.
- After a break-in: losing things that can't be replaced, broken windows, the insurance excess, and weeks of not sleeping well.

**Angle used:** she hears something outside and panics; he calmly says "check your phone, the new camera shows everything: it's the neighbour's cat". The note ad puts the cost of a break-in next to R13 a day.

---

## Sources

- Mangaung water tariffs 2025/26: https://www.mangaung.co.za/2025/07/09/public-notice-increase-for-water-tariffs-1-july-2025-30-june-2026/ and https://www.mangaung.co.za/wp-content/uploads/2025/07/Public-Notice-of-2025-26-Water-Tariffs.pdf
- City of Cape Town, finding and fixing leaks: https://www.capetown.gov.za/Media-and-news/How%20to%20find%20and%20fix%20leaks%20on%20your%20property%20to%20avoid%20excessive%20usage%20and%20warning%20letters
- Department of Water and Sanitation, water saving material: https://www.dws.gov.za/events/WaterWeek/2008/material/Bookmark.pdf
- Kandua, leaking toilets: https://kandua.com/home-advice/why-you-shouldn-t-delay-fixing-a-leaking-toilet
- Kandua, burst geyser cost: https://kandua.com/cost-guides/cost-of-fixing-a-burst-geyser-in-south-africa
- Private Property, burst geysers in sectional title: https://www.privateproperty.co.za/advice/property/articles/burst-geysers-in-sectional-title/347
- Energybee, burst geyser: https://energybee.co.za/guides/burst-geyser-what-to-do-south-africa
- Energybee, 5 kW solar price 2026: https://energybee.co.za/guides/5kw-solar-system-price-south-africa-2026
- Energybee, solar payback: https://energybee.co.za/guides/rooftop-solar-power-roi-payback-guide-south-africa-2026
- Briefly, 5 kW solar cost: https://briefly.co.za/south-africa/252657-how-a-5kw-solar-system-cost-sa-homeowners-2026/
- BizNews, solar payback: https://www.biznews.com/energy/solar-power-payback-south-africa
- Eskom 2025/26 tariffs: https://www.eskom.co.za/eskom-to-implement-nersa-approved-financial-year-2026-tariffs-removing-unintended-subsidies-and-introducing-simplified-and-transparent-tariffs-effective-1-april-2025/
- Centlec tariffs (Bloem Express): https://novanews.co.za/bloem-express/centlec-winter-tariffs-kick-in/
- ProCompare, alarm system prices: https://www.procompare.co.za/prices/security-companies/alarm-system
- Kandua, alarm systems: https://kandua.com/-/cost/alarm-systems
- Home security cost calculator: https://mortgagecalculator-za.pages.dev/home-security-cost-calculator/
- BusinessTech, crime warning for households: https://businesstech.co.za/news/property/819455/crime-warning-for-south-african-households/
- Stats SA, Victims of Crime survey: https://www.statssa.gov.za/?p=18715
- Fin24, home insurance cover: https://www.fin24.com/Money/is-your-home-insurance-really-covering-you-20181103

---

## How to remake or change the ads

Everything is plain HTML rendered with the Playwright browser that is already installed.

- All words live in `src/ads-data.js`. Change a line there, then re-render.
- Notes and chats: `cd src && node shoot-stills.js` (or `node shoot-stills.js chat leak af` for one).
- Voices: make a Python venv with `pip install kokoro-onnx soundfile`, run `npx hyperframes tts "test"` once so the model downloads, then `venv/bin/python src/make-voices.py` (videos) and `venv/bin/python src/make-slide-voices.py` (slideshows).
- Videos: `cd src && node shoot-video.js` (or `node shoot-video.js solar en`). Needs ffmpeg. Uses the voices if they exist; add `--silent` for the captions-only version, or `--test` for 5 sample frames.
- New stills (Messenger, notification, lifestyle, recruitment): `cd src && node shoot-more.js`.
- Slideshows and GIFs: `cd src && node make-hyperframes.js <build-folder> <gsap.min.js>` (get GSAP with `npm pack gsap`, because the CDN copy can be blocked).
- Drawings (kitchen, shower, roof, people) are in `src/art.js`.

## Ad copy (ready to paste into Meta Ads Manager)

### What a leak actually costs you: Afrikaans

**Primary text**

> Daardie toilet wat heeltyd loop? Dit kan tot 13 000 liter water 'n maand mors. Dis tot R500 per maand wat by die riool afloop. 💧
>
> Ons ervare vakmanne kry die lek en maak dit reg. Stuur vir ons 'n WhatsApp vir 'n gratis kwotasie.

**Headline:** Wat kos jou lek regtig?

**Organic post caption:** Tag iemand wie se toilet ook heeltyd loop 😅

### What a leak actually costs you: English

**Primary text**

> That toilet that never stops running? It can waste up to 13 000 litres of water a month. That's up to R500 a month going down the drain. 💧
>
> Our experienced pros find the leak and fix it. Send us a WhatsApp for a free quote.

**Headline:** What is your leak really costing you?

**Organic post caption:** Tag someone whose toilet also never stops running 😅

### How much people with solar actually save: Afrikaans

**Primary text**

> Hoeveel spaar mense met solar regtig? 'n 5 kW stelsel spaar omtrent R1 500 tot R3 000 per maand, en betaal homself terug in 4 tot 7 jaar. ☀️
>
> Wil jy weet wat jy sal spaar? Stuur vir ons 'n WhatsApp vir 'n gratis kwotasie van 'n ervare BouReg vakman.

**Headline:** Die son stuur nooit 'n rekening nie

**Organic post caption:** Wie is moeg vir die kragrekening? 🙋‍♀️

### How much people with solar actually save: English

**Primary text**

> How much do people with solar actually save? A 5 kW system saves about R1 500 to R3 000 a month, and pays for itself in 4 to 7 years. ☀️
>
> Want to know what you'd save? Send us a WhatsApp for a free quote from an experienced BouReg pro.

**Headline:** The sun never sends you a bill

**Organic post caption:** Who else is tired of the electricity bill? 🙋‍♀️

### Security system vs. a break-in: Afrikaans

**Primary text**

> 'n Inbraak kos jou jou TV, jou skootrekenaar, nuwe slotte, die versekering se bybetaling en weke se slaap. 'n Alarm met gewapende reaksie kos omtrent R400 per maand. Dis omtrent R13 per dag. 🏠
>
> Stuur vir ons 'n WhatsApp vir 'n gratis kwotasie van 'n ervare BouReg vakman.

**Headline:** R13 per dag vir 'n rustige nag

**Organic post caption:** Wie slaap ook nie rustig as hy weg is nie? 🙋‍♀️

### Security system vs. a break-in: English

**Primary text**

> A break-in costs you your TV, your laptop, new locks, the insurance excess and weeks of sleep. An alarm with armed response costs about R400 a month. That's about R13 a day. 🏠
>
> Send us a WhatsApp for a free quote from an experienced BouReg pro.

**Headline:** R13 a day for a quiet night

**Organic post caption:** Who else can't sleep when he's away? 🙋‍♀️

---

## Voiceover scripts (for the two-people videos)

Use these to record real voices over the existing videos (the timing follows the captions), or to brief two voice actors. A = the woman, B = the man.

### What a leak actually costs you: Afrikaans

On screen: "POV: die waterrekening is dubbel 😳"

- **Annelie:** Johan, die waterrekening is dubbel vandeesmaand!
- **Annelie:** Ons is net twee mense hier. Wat doen jy met al die water?
- **Johan:** Skat, ek was net tien minute in die stort.
- **Johan:** Maar hoor jy hoe die toilet heeltyd loop?
- **Annelie:** So?
- **Johan:** So 'n lek kan tot 13 000 liter water 'n maand mors.
- **Annelie:** Dertienduisend liter?!
- **Johan:** Ek het klaar 'n BouReg loodgieter gekry. Hy kom môre.
- **Annelie:** Ek is lief vir jou.
- **End card:** Lek iets by jou? Kry 'n ervare BouReg loodgieter. Gratis kwotasie op WhatsApp

### What a leak actually costs you: English

On screen: "POV: the water bill doubled 😳"

- **Annelie:** Johan, the water bill doubled this month!
- **Annelie:** It's just the two of us. What are you doing with all that water?
- **Johan:** Babe, I was in the shower for ten minutes.
- **Johan:** But can you hear the toilet running all the time?
- **Annelie:** So?
- **Johan:** A leak like that can waste up to 13 000 litres a month.
- **Annelie:** Thirteen thousand litres?!
- **Johan:** I already got a BouReg plumber. He's coming tomorrow.
- **Annelie:** I love you.
- **End card:** Got a leak? Get an experienced BouReg plumber. Free quote on WhatsApp

### How much people with solar actually save: Afrikaans

On screen: "POV: die krag is wéér af 😩"

- **Marlize:** Riaan! Die krag is weer af.
- **Marlize:** Die vleis in die vrieskas, die kinders se huiswerk...
- **Riaan:** Skat, kyk na die kombuisligte.
- **Marlize:** Hulle is aan? Hoe?
- **Riaan:** Solar. Ek is op die dak en kyk na die panele.
- **Riaan:** En dit spaar mense omtrent R1 500 tot R3 000 'n maand.
- **Marlize:** Jy is my held.
- **End card:** Moeg vir die kragrekening? Kyk wat solar jou kan spaar. Gratis kwotasie op WhatsApp

### How much people with solar actually save: English

On screen: "POV: the power is out again 😩"

- **Marlize:** Riaan! The power is off again.
- **Marlize:** The meat in the freezer, the kids' homework...
- **Riaan:** Babe, look at the kitchen lights.
- **Marlize:** They're on? How?
- **Riaan:** Solar. I'm on the roof checking the panels.
- **Riaan:** And it saves people about R1 500 to R3 000 a month.
- **Marlize:** You're my hero.
- **End card:** Tired of the electricity bill? See what solar could save you. Free quote on WhatsApp

### Security system vs. a break-in: Afrikaans

On screen: "POV: jy hoor iets buite in die nag 😰"

- **Elmarie:** Pieter, ek hoor iets buite.
- **Elmarie:** Die hond blaf, iemand is by die hek. Ek bel nou die polisie!
- **Pieter:** Rustig, skat. Kyk op jou foon.
- **Pieter:** Die nuwe kamera wys alles. Dis die buurman se kat.
- **Elmarie:** O. Dis net die kat.
- **Pieter:** En as dit ooit nie die kat is nie, stuur die alarm dadelik gewapende reaksie.
- **Elmarie:** Ek gaan vanaand lekker slaap.
- **End card:** Slaap rustig. Alarm, kameras en gewapende reaksie. Gratis kwotasie op WhatsApp

### Security system vs. a break-in: English

On screen: "POV: you hear something outside at night 😰"

- **Elmarie:** Pieter, I hear something outside.
- **Elmarie:** The dog is barking, someone's at the gate. I'm calling the police!
- **Pieter:** Relax, babe. Check your phone.
- **Pieter:** The new camera shows everything. It's the neighbour's cat.
- **Elmarie:** Oh. It's just the cat.
- **Pieter:** And if it's ever not the cat, the alarm sends armed response right away.
- **Elmarie:** I'm sleeping well tonight.
- **End card:** Sleep well. Alarms, cameras and armed response. Free quote on WhatsApp

---

## AI video prompts (for a version with real-looking people and voices)

Written for video tools that generate speech, such as Google Veo 3 or similar. Generate each person as a separate 8 second clip in portrait (9:16), then stack them in a video call layout in CapCut. Keep each clip to two or three lines; split longer scripts over more clips. Check the Afrikaans pronunciation before you use it: AI voices often get Afrikaans wrong, so the English version is safer for AI, and the Afrikaans version is better with real people.

### What a leak actually costs you: Afrikaans

**Clip A (Annelie)**

```text
Vertical 9:16 selfie video call footage, front phone camera, handheld, slight natural shake, soft daylight, realistic skin, no text on screen. a South African woman in her 30s, shoulder-length brown hair, rust-red T-shirt, standing in a bright, modest suburban kitchen in Bloemfontein, holding a printed municipal water bill, worried and exasperated, speaking Afrikaans with a natural Free State accent, looking into the phone camera and talking to her husband. She says: "Johan, die waterrekening is dubbel vandeesmaand!" ... "Ons is net twee mense hier. Wat doen jy met al die water?" ... "So?" ... "Dertienduisend liter?!" ... "Ek is lief vir jou.". Natural pauses between lines, real emotion, no music.
```

**Clip B (Johan)**

```text
Vertical 9:16 selfie video call footage, front phone camera, handheld. her husband in his 30s, wet hair with a white towel over his head and shoulders, in a tiled bathroom with steam and a running shower behind him, calm and amused, speaking Afrikaans with a natural Free State accent, looking into the phone camera and answering his wife. He says: "Skat, ek was net tien minute in die stort." ... "Maar hoor jy hoe die toilet heeltyd loop?" ... "So 'n lek kan tot 13 000 liter water 'n maand mors." ... "Ek het klaar 'n BouReg loodgieter gekry. Hy kom môre.". Relaxed, a small grin, natural pauses, no music, no text on screen.
```

### What a leak actually costs you: English

**Clip A (Annelie)**

```text
Vertical 9:16 selfie video call footage, front phone camera, handheld, slight natural shake, soft daylight, realistic skin, no text on screen. a South African woman in her 30s, shoulder-length brown hair, rust-red T-shirt, standing in a bright, modest suburban kitchen in Bloemfontein, holding a printed municipal water bill, worried and exasperated, speaking English with a natural white South African accent, looking into the phone camera and talking to her husband. She says: "Johan, the water bill doubled this month!" ... "It's just the two of us. What are you doing with all that water?" ... "So?" ... "Thirteen thousand litres?!" ... "I love you.". Natural pauses between lines, real emotion, no music.
```

**Clip B (Johan)**

```text
Vertical 9:16 selfie video call footage, front phone camera, handheld. her husband in his 30s, wet hair with a white towel over his head and shoulders, in a tiled bathroom with steam and a running shower behind him, calm and amused, speaking English with a natural white South African accent, looking into the phone camera and answering his wife. He says: "Babe, I was in the shower for ten minutes." ... "But can you hear the toilet running all the time?" ... "A leak like that can waste up to 13 000 litres a month." ... "I already got a BouReg plumber. He's coming tomorrow.". Relaxed, a small grin, natural pauses, no music, no text on screen.
```

**Story beat:** She is upset about the doubled water bill. He is calm, then points out the toilet that keeps running. Ends with her relieved and smiling.

### How much people with solar actually save: Afrikaans

**Clip A (Marlize)**

```text
Vertical 9:16 selfie video call footage, front phone camera, handheld, slight natural shake, soft daylight, realistic skin, no text on screen. a South African woman in her 30s, dark hair, olive-green top, in a kitchen during a power cut at dusk, the room dark, stressed, the freezer door open behind her, speaking Afrikaans with a natural Free State accent, looking into the phone camera and talking to her husband. She says: "Riaan! Die krag is weer af." ... "Die vleis in die vrieskas, die kinders se huiswerk..." ... "Hulle is aan? Hoe?" ... "Jy is my held.". Natural pauses between lines, real emotion, no music.
```

**Clip B (Riaan)**

```text
Vertical 9:16 selfie video call footage, front phone camera, handheld. her husband in his 30s with a short beard and a yellow cap, standing on a red tin roof next to solar panels in bright afternoon sun, relaxed and proud, speaking Afrikaans with a natural Free State accent, looking into the phone camera and answering his wife. He says: "Skat, kyk na die kombuisligte." ... "Solar. Ek is op die dak en kyk na die panele." ... "En dit spaar mense omtrent R1 500 tot R3 000 'n maand.". Relaxed, a small grin, natural pauses, no music, no text on screen.
```

### How much people with solar actually save: English

**Clip A (Marlize)**

```text
Vertical 9:16 selfie video call footage, front phone camera, handheld, slight natural shake, soft daylight, realistic skin, no text on screen. a South African woman in her 30s, dark hair, olive-green top, in a kitchen during a power cut at dusk, the room dark, stressed, the freezer door open behind her, speaking English with a natural white South African accent, looking into the phone camera and talking to her husband. She says: "Riaan! The power is off again." ... "The meat in the freezer, the kids' homework..." ... "They're on? How?" ... "You're my hero.". Natural pauses between lines, real emotion, no music.
```

**Clip B (Riaan)**

```text
Vertical 9:16 selfie video call footage, front phone camera, handheld. her husband in his 30s with a short beard and a yellow cap, standing on a red tin roof next to solar panels in bright afternoon sun, relaxed and proud, speaking English with a natural white South African accent, looking into the phone camera and answering his wife. He says: "Babe, look at the kitchen lights." ... "Solar. I'm on the roof checking the panels." ... "And it saves people about R1 500 to R3 000 a month.". Relaxed, a small grin, natural pauses, no music, no text on screen.
```

**Story beat:** Halfway through, the kitchen lights switch on behind her while the street outside stays dark. Ends with her laughing, impressed.

### Security system vs. a break-in: Afrikaans

**Clip A (Elmarie)**

```text
Vertical 9:16 selfie video call footage, front phone camera, handheld, slight natural shake, soft daylight, realistic skin, no text on screen. a South African woman in her 30s, blonde hair, navy jersey, in a dim lounge at night lit by one lamp, a dark window behind her, frightened, whispering, speaking Afrikaans with a natural Free State accent, looking into the phone camera and talking to her husband. She says: "Pieter, ek hoor iets buite." ... "Die hond blaf, iemand is by die hek. Ek bel nou die polisie!" ... "O. Dis net die kat." ... "Ek gaan vanaand lekker slaap.". Natural pauses between lines, real emotion, no music.
```

**Clip B (Pieter)**

```text
Vertical 9:16 selfie video call footage, front phone camera, handheld. her husband in his 30s, short brown hair, collared shirt and tie, in a hotel room or office during a work trip, calm and reassuring, speaking Afrikaans with a natural Free State accent, looking into the phone camera and answering his wife. He says: "Rustig, skat. Kyk op jou foon." ... "Die nuwe kamera wys alles. Dis die buurman se kat." ... "En as dit ooit nie die kat is nie, stuur die alarm dadelik gewapende reaksie.". Relaxed, a small grin, natural pauses, no music, no text on screen.
```

### Security system vs. a break-in: English

**Clip A (Elmarie)**

```text
Vertical 9:16 selfie video call footage, front phone camera, handheld, slight natural shake, soft daylight, realistic skin, no text on screen. a South African woman in her 30s, blonde hair, navy jersey, in a dim lounge at night lit by one lamp, a dark window behind her, frightened, whispering, speaking English with a natural white South African accent, looking into the phone camera and talking to her husband. She says: "Pieter, I hear something outside." ... "The dog is barking, someone's at the gate. I'm calling the police!" ... "Oh. It's just the cat." ... "I'm sleeping well tonight.". Natural pauses between lines, real emotion, no music.
```

**Clip B (Pieter)**

```text
Vertical 9:16 selfie video call footage, front phone camera, handheld. her husband in his 30s, short brown hair, collared shirt and tie, in a hotel room or office during a work trip, calm and reassuring, speaking English with a natural white South African accent, looking into the phone camera and answering his wife. He says: "Relax, babe. Check your phone." ... "The new camera shows everything. It's the neighbour's cat." ... "And if it's ever not the cat, the alarm sends armed response right away.". Relaxed, a small grin, natural pauses, no music, no text on screen.
```

**Story beat:** She shows a security camera clip on her phone: it is the neighbour's cat on the wall. Ends with her relieved, laughing at herself.

---

## Filming script (with two real people)

This is the version most likely to perform best: real faces, real voices, real Bloemfontein houses.

1. Two people (a couple, friends or staff) each film themselves with the front camera, phone held upright, at arm's length, in the locations described above.
2. Record each person's lines separately, with a two second pause between lines. Do every line three times: once calm, once bigger, once very big.
3. In CapCut: put her clip on top and his clip at the bottom (the same layout as the cartoon videos), cut the pauses, and add the hook text at the top for the first three seconds.
4. Add auto-captions (CapCut can caption Afrikaans and English) and check the spelling.
5. End on the BouReg end card from the cartoon video (take a screenshot of its last frame) for 3 seconds.
6. Keep it under 30 seconds. The first 2 seconds must show her panicking: that is the hook.

## What to test first

- Run the **chat stills** and the **videos** against each other in the same ad set: the chat meme is the strongest hook, the video tells the same joke for people who scroll Reels.
- Run the **note ads** to colder audiences who need the numbers.
- Afrikaans first for Bloemfontein, then try the English versions against the same audience.
