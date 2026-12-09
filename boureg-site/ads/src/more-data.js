/* BouReg ad pack, round 2: words for the new formats.
   messenger = Messenger-style chat still ("me" is her; a message with a third item quotes her message: "Replied to you")
   notify    = 2-slide carousel: a lock-screen notification, then the opened message (the "Baby please come back" trick)
   life      = lifestyle image ad
   slides    = slideshow video (each slide is read out)
   gif       = 5 second looping GIF (messages popping in)
   recruit   = contractor recruitment posts, one per niche (outreach)
   No em dashes anywhere. */
window.MORE = {
  leak: {
    af: {
      messenger: { name: "Johan", msgs: [
        ["me", "Ons waterrekening is R1 100 vandeesmaand"],
        ["me", "Verlede maand was dit R550"],
        ["me", "Jy en jou lang storte 🙄"],
        ["them", "Ek was 10 min in die stort 😂", "Jy en jou lang storte 🙄"],
        ["them", "Dis die toilet. Hy loop al 'n maand"],
        ["them", "Dit kan tot 13 000 liter 'n maand mors"],
        ["me", "En nou?"],
        ["them", "BouReg se loodgieter kom môre 08:00"],
        ["me", "Oukei. Jy's vergewe ❤️"]
      ] },
      notify: { from: "Jou geld 💸", text: "Baby kom asseblief terug, ek mis jou 🥺",
        open: "Ek is weg saam met die water van die toilet wat heeltyd loop. Tot R500 elke maand.\n\nLaat 'n ervare BouReg loodgieter die lek regmaak, dan bly ek by jou.\n\nGratis kwotasie: stuur vir BouReg 'n WhatsApp." },
      life: { head: "Warm water vir badtyd. Elke aand.", sub: "Geysers en lekke reggemaak deur ervare BouReg loodgieters in Bloemfontein.", cta: "Gratis kwotasie op WhatsApp" },
      slides: [
        { big: "Jou toilet loop heeltyd?", say: "Loop jou toilet heeltyd?" },
        { big: "13 000 liter", small: "water wat dit tot 'n maand kan mors", say: "Dit kan tot dertienduisend liter water 'n maand mors." },
        { big: "R500", small: "tot soveel per maand. R6 000 per jaar.", say: "Dis tot vyfhonderd rand per maand. Sesduisend rand per jaar." },
        { big: "R5 000 tot R12 000", small: "vir 'n gebarste geyser", say: "En 'n gebarste geyser kos vyfduisend tot twaalfduisend rand." },
        { big: "Laat dit regmaak", small: "Dit kos dikwels minder as een maand se lek", say: "Om dit reg te maak kos dikwels minder as een maand se lek." },
        { big: "BouReg", small: "Ervare loodgieters in Bloemfontein. Gratis kwotasie op WhatsApp.", say: "Ervare Bou Reg loodgieters in Bloemfontein. Stuur vir ons 'n WhatsApp.", end: true }
      ],
      gif: { name: "Johan", msgs: [["me", "JOHAN"], ["me", "Die waterrekening is DUBBEL 😳"], ["me", "ANTWOORD MY"], ["them", "Ek was net 10 min in die stort 😂"]] }
    },
    en: {
      messenger: { name: "Johan", msgs: [
        ["me", "Our water bill is R1 100 this month"],
        ["me", "Last month it was R550"],
        ["me", "You and your long showers 🙄"],
        ["them", "I was in the shower for 10 min 😂", "You and your long showers 🙄"],
        ["them", "It's the toilet. It's been running for a month"],
        ["them", "That can waste up to 13 000 litres a month"],
        ["me", "So now what?"],
        ["them", "BouReg's plumber is coming tomorrow at 08:00"],
        ["me", "Okay. You're forgiven ❤️"]
      ] },
      notify: { from: "Your money 💸", text: "Baby please come back, I miss you 🥺",
        open: "I left with the water from the toilet that never stops running. Up to R500 every month.\n\nLet an experienced BouReg plumber fix the leak, and I'll stay with you.\n\nFree quote: send BouReg a WhatsApp." },
      life: { head: "Hot water for bath time. Every night.", sub: "Geysers and leaks fixed by experienced BouReg plumbers in Bloemfontein.", cta: "Free quote on WhatsApp" },
      slides: [
        { big: "Toilet always running?", say: "Is your toilet always running?" },
        { big: "13 000 litres", small: "of water it can waste in a month", say: "It can waste up to thirteen thousand litres of water a month." },
        { big: "R500", small: "up to that much a month. R6 000 a year.", say: "That's up to five hundred rand a month. Six thousand rand a year." },
        { big: "R5 000 to R12 000", small: "for a burst geyser", say: "And a burst geyser costs five to twelve thousand rand." },
        { big: "Get it fixed", small: "It often costs less than one month of the leak", say: "Fixing it often costs less than one month of the leak." },
        { big: "BouReg", small: "Experienced plumbers in Bloemfontein. Free quote on WhatsApp.", say: "Experienced Bow Reg plumbers in Bloemfontein. Send us a WhatsApp.", end: true }
      ],
      gif: { name: "Johan", msgs: [["me", "JOHAN"], ["me", "The water bill DOUBLED 😳"], ["me", "ANSWER ME"], ["them", "I was in the shower for 10 min 😂"]] }
    }
  },

  solar: {
    af: {
      messenger: { name: "Riaan", msgs: [
        ["me", "Die krag is weer af"],
        ["me", "Die vleis in die vrieskas 😩"],
        ["me", "Hoe lank nog??"],
        ["them", "Nie by ons nie 😎", "Die krag is weer af"],
        ["them", "Die solar het oorgeskakel. Kyk na die ligte"],
        ["me", "Wag... die ligte IS aan"],
        ["them", "En mense spaar omtrent R1 500 tot R3 000 'n maand op krag"],
        ["me", "Hoekom het ons dit nie vroeër gedoen nie 😭"]
      ] },
      notify: { from: "Die son ☀️", text: "Ek skyn elke dag vir jou en jy ignoreer my 💔",
        open: "Ek kan jou omtrent R1 500 tot R3 000 'n maand op die kragrekening spaar. En die ligte bly aan as die krag af is.\n\nVra BouReg vir 'n gratis solar kwotasie van 'n ervare vakman in Bloemfontein.\n\nStuur 'n WhatsApp." },
      life: { head: "As die krag afgaan, bly dit huis.", sub: "Solar wat omtrent R1 500 tot R3 000 'n maand spaar. Geïnstalleer deur ervare BouReg vakmanne.", cta: "Gratis kwotasie op WhatsApp" },
      slides: [
        { big: "Hoeveel spaar solar regtig?", say: "Hoeveel spaar mense met solar regtig?" },
        { big: "R75 000 tot R95 000", small: "vir 'n 5 kW stelsel, geïnstalleer", say: "'n Vyf kilowatt stelsel kos omtrent vyf-en-sewentig tot vyf-en-negentigduisend rand." },
        { big: "R1 500 tot R3 000", small: "wat mense omtrent per maand spaar", say: "Mense spaar omtrent vyftienhonderd tot drieduisend rand per maand." },
        { big: "4 tot 7 jaar", small: "dan het dit homself terugbetaal", say: "Dit betaal homself terug in vier tot sewe jaar." },
        { big: "Die ligte bly aan", small: "selfs as die krag af is", say: "En die ligte bly aan as die krag af is." },
        { big: "BouReg", small: "Ervare solar vakmanne in Bloemfontein. Gratis kwotasie op WhatsApp.", say: "Vra Bou Reg vir 'n gratis kwotasie. Stuur vir ons 'n WhatsApp.", end: true }
      ],
      gif: { name: "Riaan", msgs: [["me", "Die krag is WEER af 😩"], ["me", "Riaan??"], ["me", "WAAR IS JY"], ["them", "Op die dak 😂 Kyk na die ligte ☀️"]] }
    },
    en: {
      messenger: { name: "Riaan", msgs: [
        ["me", "The power is off again"],
        ["me", "The meat in the freezer 😩"],
        ["me", "How much longer??"],
        ["them", "Not at our house 😎", "The power is off again"],
        ["them", "The solar switched over. Look at the lights"],
        ["me", "Wait... the lights ARE on"],
        ["them", "And people save about R1 500 to R3 000 a month on power"],
        ["me", "Why didn't we do this sooner 😭"]
      ] },
      notify: { from: "The sun ☀️", text: "I shine for you every day and you ignore me 💔",
        open: "I could save you about R1 500 to R3 000 a month on the electricity bill. And the lights stay on when the power goes off.\n\nAsk BouReg for a free solar quote from an experienced pro in Bloemfontein.\n\nSend a WhatsApp." },
      life: { head: "When the power goes out, it still feels like home.", sub: "Solar that saves about R1 500 to R3 000 a month. Installed by experienced BouReg pros.", cta: "Free quote on WhatsApp" },
      slides: [
        { big: "How much does solar really save?", say: "How much do people with solar really save?" },
        { big: "R75 000 to R95 000", small: "for a 5 kW system, installed", say: "A five kilowatt system costs about seventy five to ninety five thousand rand." },
        { big: "R1 500 to R3 000", small: "what people save a month", say: "People save about fifteen hundred to three thousand rand a month." },
        { big: "4 to 7 years", small: "and it has paid for itself", say: "It pays for itself in four to seven years." },
        { big: "The lights stay on", small: "even when the power is off", say: "And the lights stay on when the power goes off." },
        { big: "BouReg", small: "Experienced solar pros in Bloemfontein. Free quote on WhatsApp.", say: "Ask Bow Reg for a free quote. Send us a WhatsApp.", end: true }
      ],
      gif: { name: "Riaan", msgs: [["me", "The power is off AGAIN 😩"], ["me", "Riaan??"], ["me", "WHERE ARE YOU"], ["them", "On the roof 😂 Look at the lights ☀️"]] }
    }
  },

  security: {
    af: {
      messenger: { name: "Pieter", msgs: [
        ["me", "Daar's iemand by die hek"],
        ["me", "Ek is so bang 😰"],
        ["me", "Jy's nog 2 ure weg"],
        ["them", "Ek kyk nou op die kamera", "Daar's iemand by die hek"],
        ["them", "Dis die buurman se kat 😂"],
        ["them", "En as dit ooit nie die kat is nie, stuur die alarm dadelik gewapende reaksie"],
        ["me", "Dankie dat jy die alarm laat insit het ❤️"]
      ] },
      notify: { from: "Jou TV 📺", text: "Ek is bang om alleen by die huis te wees 😰",
        open: "Inbrekers soek eerste vir my, die skootrekenaar en die juwele.\n\n'n Alarm met gewapende reaksie kos omtrent R13 'n dag. Laat 'n ervare BouReg vakman dit insit.\n\nGratis kwotasie: stuur vir BouReg 'n WhatsApp." },
      life: { head: "Beskerm die mense vir wie jy lief is.", sub: "Alarms, kameras en gewapende reaksie. Van omtrent R13 'n dag.", cta: "Gratis kwotasie op WhatsApp" },
      slides: [
        { big: "Alarm of inbraak?", say: "Wat kos meer? 'n Alarm, of 'n inbraak?" },
        { big: "Jou TV, skootrekenaar en juwele", small: "is die eerste goed wat inbrekers vat", say: "Inbrekers vat eerste jou TV, skootrekenaar en juwele." },
        { big: "Plus", small: "gebreekte vensters, nuwe slotte en jou versekering se bybetaling", say: "Plus gebreekte vensters, nuwe slotte en jou versekering se bybetaling." },
        { big: "R400", small: "omtrent, per maand vir 'n alarm met monitering", say: "'n Alarm met monitering kos omtrent vierhonderd rand per maand." },
        { big: "R13 'n dag", small: "vir 'n rustige nag", say: "Dis omtrent dertien rand 'n dag vir 'n rustige nag." },
        { big: "BouReg", small: "Alarms, kameras en gewapende reaksie in Bloemfontein. Gratis kwotasie op WhatsApp.", say: "Vra Bou Reg vir 'n gratis kwotasie. Stuur vir ons 'n WhatsApp.", end: true }
      ],
      gif: { name: "Pieter", msgs: [["me", "Daar's iemand by die hek 😰"], ["me", "PIETER"], ["me", "Ek bel die polisie"], ["them", "Rustig 😂 Dis die buurman se kat"]] }
    },
    en: {
      messenger: { name: "Pieter", msgs: [
        ["me", "There's someone at the gate"],
        ["me", "I'm so scared 😰"],
        ["me", "You're still 2 hours away"],
        ["them", "Checking the camera now", "There's someone at the gate"],
        ["them", "It's the neighbour's cat 😂"],
        ["them", "And if it's ever not the cat, the alarm sends armed response right away"],
        ["me", "Thank you for getting the alarm put in ❤️"]
      ] },
      notify: { from: "Your TV 📺", text: "I'm scared to be home alone 😰",
        open: "Burglars look for me first, then the laptop and the jewellery.\n\nAn alarm with armed response costs about R13 a day. Let an experienced BouReg pro put it in.\n\nFree quote: send BouReg a WhatsApp." },
      life: { head: "Protect the people you love.", sub: "Alarms, cameras and armed response. From about R13 a day.", cta: "Free quote on WhatsApp" },
      slides: [
        { big: "Alarm or break-in?", say: "What costs more? An alarm, or a break-in?" },
        { big: "Your TV, laptop and jewellery", small: "are the first things burglars take", say: "Burglars take your TV, laptop and jewellery first." },
        { big: "Plus", small: "broken windows, new locks and your insurance excess", say: "Plus broken windows, new locks and your insurance excess." },
        { big: "R400", small: "about, a month for an alarm with monitoring", say: "An alarm with monitoring costs about four hundred rand a month." },
        { big: "R13 a day", small: "for a quiet night", say: "That's about thirteen rand a day for a quiet night." },
        { big: "BouReg", small: "Alarms, cameras and armed response in Bloemfontein. Free quote on WhatsApp.", say: "Ask Bow Reg for a free quote. Send us a WhatsApp.", end: true }
      ],
      gif: { name: "Pieter", msgs: [["me", "Someone's at the gate 😰"], ["me", "PIETER"], ["me", "I'm calling the police"], ["them", "Relax 😂 It's the neighbour's cat"]] }
    }
  }
};

/* Outreach: we are looking for 2 pros in each niche. They sign up free on the contractor page. */
window.RECRUIT = {
  link: "boureg-upington.netlify.app/vakmanne.html",
  niches: [
    { id: "plumbing", emoji: "🔧",
      af: { title: "Ons soek 2 loodgieters in Bloemfontein", who: "Geysers, lekke, toilette en pype." },
      en: { title: "We're looking for 2 plumbers in Bloemfontein", who: "Geysers, leaks, toilets and pipes." } },
    { id: "building", emoji: "🧱",
      af: { title: "Ons soek 2 bouers en kasmakers in Bloemfontein", who: "Opknappings, aanbouings en ingeboude kaste." },
      en: { title: "We're looking for 2 builders and cupboard makers in Bloemfontein", who: "Renovations, additions and built-in cupboards." } },
    { id: "electrical", emoji: "⚡",
      af: { title: "Ons soek 2 elektrisiëns en solar installeerders in Bloemfontein", who: "Elektries, solar, alarms en kameras." },
      en: { title: "We're looking for 2 electricians and solar installers in Bloemfontein", who: "Electrical, solar, alarms and cameras." } },
    { id: "outdoor", emoji: "🌿",
      af: { title: "Ons soek 2 tuin-, swembad- en plaagbeheer dienste in Bloemfontein", who: "Tuine, swembaddens, plaagbeheer en skoonmaak." },
      en: { title: "We're looking for 2 garden, pool and pest control services in Bloemfontein", who: "Gardens, pools, pest control and cleaning." } },
    { id: "roofing", emoji: "🏠",
      af: { title: "Ons soek 2 dakwerkers en lugversorging installeerders in Bloemfontein", who: "Dakke, waterdigting, motorafdakke en lugversorging." },
      en: { title: "We're looking for 2 roofers and aircon installers in Bloemfontein", who: "Roofs, waterproofing, carports and aircon." } }
  ],
  af: {
    body: "Ons is BouReg. Ons help huiseienaars in Bloemfontein om ervare vakmanne te kry, en ons doen die bemarking vir jou.\n\nAansluit is gratis. Jy betaal net 'n persentasie van die werk wat ons vir jou bespreek.\n\nSluit aan via die skakel 👇",
    caption: "Ken jy 'n goeie vakman? Tag hom of haar 👇"
  },
  en: {
    body: "We're BouReg. We help homeowners in Bloemfontein find experienced pros, and we do the marketing for you.\n\nJoining is free. You only pay a percentage of the work we book for you.\n\nSign up via the link 👇",
    caption: "Know a good tradesperson? Tag them 👇"
  }
};
