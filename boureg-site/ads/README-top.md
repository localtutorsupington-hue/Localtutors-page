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

