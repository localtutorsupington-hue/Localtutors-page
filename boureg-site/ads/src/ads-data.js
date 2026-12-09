/* BouReg ad pack: every word of every ad lives here.
   3 topics (leak, solar, security) x 2 languages (af, en).
   note  = the "phone notes" still
   chat  = the chat-screenshot still ("me" is her phone, "them" is him)
   talk  = the two-people video (a = her, b = him). A third item on a line sets her face: shock, calm or happy
   end   = the video's last card
   Numbers come from the research in ../README.md. Keep them hedged ("tot", "omtrent"). */
window.ADS = {
  leak: {
    art: "leak",
    af: {
      note: {
        title: "Wat 'n lek jou regtig kos",
        items: [
          "Lekkende toilet: tot 13 000 liter water per maand",
          "Dis tot R500 per maand, of R6 000 per jaar",
          "Gebarste geyser: R5 000 tot R12 000",
          "Plus jou versekering se bybetaling"
        ],
        callout: "Om dit reg te maak kos dikwels minder as een maand se lek"
      },
      chat: {
        name: "Johan", emoji: "❤️", status: "aanlyn", type: "Boodskap",
        msgs: [
          ["me", "Johan"],
          ["me", "Die waterrekening is DUBBEL vandeesmaand 😳"],
          ["me", "Ons is net twee mense in die huis"],
          ["me", "Wat doen jy met al die water??"],
          ["me", "JOHAN ANTWOORD MY"],
          ["them", "Ek was net 10 min in die stort 😂"],
          ["them", "Maar die toilet loop heeltyd. Dit mors tot 13 000 liter 'n maand"],
          ["me", "13 000???"],
          ["them", "Het klaar 'n BouReg loodgieter gekry. Hy kom môre"],
          ["me", "Ek is lief vir jou ❤️"]
        ]
      },
      talk: {
        a: "Annelie", b: "Johan", bScene: "shower", hook: "POV: die waterrekening is dubbel 😳",
        lines: [
          ["a", "Johan, die waterrekening is dubbel vandeesmaand!"],
          ["a", "Ons is net twee mense hier. Wat doen jy met al die water?"],
          ["b", "Skat, ek was net tien minute in die stort."],
          ["b", "Maar hoor jy hoe die toilet heeltyd loop?"],
          ["a", "So?"],
          ["b", "So 'n lek kan tot 13 000 liter water 'n maand mors."],
          ["a", "Dertienduisend liter?!", "shock"],
          ["b", "Ek het klaar 'n BouReg loodgieter gekry. Hy kom môre."],
          ["a", "Ek is lief vir jou.", "happy"]
        ]
      },
      end: { big: "Lek iets by jou?", small: "Kry 'n ervare BouReg loodgieter.", cta: "Gratis kwotasie op WhatsApp" },
      copy: {
        primary: "Daardie toilet wat heeltyd loop? Dit kan tot 13 000 liter water 'n maand mors. Dis tot R500 per maand wat by die riool afloop. 💧\n\nOns ervare vakmanne kry die lek en maak dit reg. Stuur vir ons 'n WhatsApp vir 'n gratis kwotasie.",
        headline: "Wat kos jou lek regtig?",
        caption: "Tag iemand wie se toilet ook heeltyd loop 😅"
      }
    },
    en: {
      note: {
        title: "What a leak actually costs you",
        items: [
          "Leaking toilet: up to 13 000 litres of water a month",
          "That's up to R500 a month, or R6 000 a year",
          "Burst geyser: R5 000 to R12 000",
          "Plus your insurance excess"
        ],
        callout: "Fixing it often costs less than one month of the leak"
      },
      chat: {
        name: "Johan", emoji: "❤️", status: "online", type: "Message",
        msgs: [
          ["me", "Johan"],
          ["me", "The water bill DOUBLED this month 😳"],
          ["me", "It's just the two of us in this house"],
          ["me", "What are you doing with all that water??"],
          ["me", "JOHAN ANSWER ME"],
          ["them", "I was in the shower for 10 min 😂"],
          ["them", "But the toilet keeps running. That can waste up to 13 000 litres a month"],
          ["me", "13 000???"],
          ["them", "Already got a BouReg plumber. He's coming tomorrow"],
          ["me", "I love you ❤️"]
        ]
      },
      talk: {
        a: "Annelie", b: "Johan", bScene: "shower", hook: "POV: the water bill doubled 😳",
        lines: [
          ["a", "Johan, the water bill doubled this month!"],
          ["a", "It's just the two of us. What are you doing with all that water?"],
          ["b", "Babe, I was in the shower for ten minutes."],
          ["b", "But can you hear the toilet running all the time?"],
          ["a", "So?"],
          ["b", "A leak like that can waste up to 13 000 litres a month."],
          ["a", "Thirteen thousand litres?!", "shock"],
          ["b", "I already got a BouReg plumber. He's coming tomorrow."],
          ["a", "I love you.", "happy"]
        ]
      },
      end: { big: "Got a leak?", small: "Get an experienced BouReg plumber.", cta: "Free quote on WhatsApp" },
      copy: {
        primary: "That toilet that never stops running? It can waste up to 13 000 litres of water a month. That's up to R500 a month going down the drain. 💧\n\nOur experienced pros find the leak and fix it. Send us a WhatsApp for a free quote.",
        headline: "What is your leak really costing you?",
        caption: "Tag someone whose toilet also never stops running 😅"
      }
    }
  },

  solar: {
    art: "solar",
    af: {
      note: {
        title: "Hoeveel spaar mense met solar regtig?",
        items: [
          "5 kW stelsel: omtrent R75 000 tot R95 000 geïnstalleer",
          "Spaar omtrent R1 500 tot R3 000 per maand",
          "Betaal homself terug in 4 tot 7 jaar",
          "Die ligte bly aan as die krag af is"
        ],
        callout: "Die son stuur nooit vir jou 'n rekening nie"
      },
      chat: {
        name: "Riaan", emoji: "☀️", status: "aanlyn", type: "Boodskap",
        msgs: [
          ["me", "Skat"],
          ["me", "Die krag is WEER af 😩"],
          ["me", "Die vleis in die vrieskas gaan sleg word"],
          ["me", "En die kinders se huiswerk???"],
          ["me", "Waar IS jy"],
          ["them", "Op die dak 😂"],
          ["them", "Kyk na die kombuis. Die ligte is aan"],
          ["me", "...hoe?"],
          ["them", "Solar. En dit spaar mense omtrent R1 500 tot R3 000 'n maand"],
          ["me", "Jy is my held ☀️"]
        ]
      },
      talk: {
        a: "Marlize", b: "Riaan", bScene: "roof", hook: "POV: die krag is wéér af 😩", litFrom: 2,
        lines: [
          ["a", "Riaan! Die krag is weer af."],
          ["a", "Die vleis in die vrieskas, die kinders se huiswerk..."],
          ["b", "Skat, kyk na die kombuisligte."],
          ["a", "Hulle is aan? Hoe?", "shock"],
          ["b", "Solar. Ek is op die dak en kyk na die panele."],
          ["b", "En dit spaar mense omtrent R1 500 tot R3 000 'n maand."],
          ["a", "Jy is my held.", "happy"]
        ]
      },
      end: { big: "Moeg vir die kragrekening?", small: "Kyk wat solar jou kan spaar.", cta: "Gratis kwotasie op WhatsApp" },
      copy: {
        primary: "Hoeveel spaar mense met solar regtig? 'n 5 kW stelsel spaar omtrent R1 500 tot R3 000 per maand, en betaal homself terug in 4 tot 7 jaar. ☀️\n\nWil jy weet wat jy sal spaar? Stuur vir ons 'n WhatsApp vir 'n gratis kwotasie van 'n ervare BouReg vakman.",
        headline: "Die son stuur nooit 'n rekening nie",
        caption: "Wie is moeg vir die kragrekening? 🙋‍♀️"
      }
    },
    en: {
      note: {
        title: "How much do people with solar actually save?",
        items: [
          "5 kW system: about R75 000 to R95 000 installed",
          "Saves about R1 500 to R3 000 a month",
          "Pays for itself in 4 to 7 years",
          "The lights stay on when the power goes off"
        ],
        callout: "The sun never sends you a bill"
      },
      chat: {
        name: "Riaan", emoji: "☀️", status: "online", type: "Message",
        msgs: [
          ["me", "Babe"],
          ["me", "The power is off AGAIN 😩"],
          ["me", "The meat in the freezer is going to go off"],
          ["me", "And the kids' homework???"],
          ["me", "Where ARE you"],
          ["them", "On the roof 😂"],
          ["them", "Look at the kitchen. The lights are on"],
          ["me", "...how?"],
          ["them", "Solar. And it saves people about R1 500 to R3 000 a month"],
          ["me", "You're my hero ☀️"]
        ]
      },
      talk: {
        a: "Marlize", b: "Riaan", bScene: "roof", hook: "POV: the power is out again 😩", litFrom: 2,
        lines: [
          ["a", "Riaan! The power is off again."],
          ["a", "The meat in the freezer, the kids' homework..."],
          ["b", "Babe, look at the kitchen lights."],
          ["a", "They're on? How?", "shock"],
          ["b", "Solar. I'm on the roof checking the panels."],
          ["b", "And it saves people about R1 500 to R3 000 a month."],
          ["a", "You're my hero.", "happy"]
        ]
      },
      end: { big: "Tired of the electricity bill?", small: "See what solar could save you.", cta: "Free quote on WhatsApp" },
      copy: {
        primary: "How much do people with solar actually save? A 5 kW system saves about R1 500 to R3 000 a month, and pays for itself in 4 to 7 years. ☀️\n\nWant to know what you'd save? Send us a WhatsApp for a free quote from an experienced BouReg pro.",
        headline: "The sun never sends you a bill",
        caption: "Who else is tired of the electricity bill? 🙋‍♀️"
      }
    }
  },

  security: {
    art: "security",
    af: {
      note: {
        title: "'n Alarm teenoor 'n inbraak",
        groups: [
          { head: "As hulle inbreek:", bad: true, items: [
            "Jou TV, skootrekenaar en juwele",
            "Gebreekte venster en nuwe slotte",
            "Jou versekering se bybetaling",
            "Weke se nagte wat jy nie rustig slaap nie"
          ] },
          { head: "Alarm en gewapende reaksie:", bad: false, items: [
            "Omtrent R400 per maand",
            "Dikwels afslag op jou versekering"
          ] }
        ],
        callout: "Dis omtrent R13 per dag vir 'n rustige nag"
      },
      chat: {
        name: "Pieter", emoji: "🏠", status: "aanlyn", type: "Boodskap",
        msgs: [
          ["me", "Ek hoor iets buite"],
          ["me", "Pieter"],
          ["me", "Iemand is by die hek 😰"],
          ["me", "Die hond blaf heeltyd"],
          ["me", "Ek bel nou die polisie"],
          ["me", "PIETER"],
          ["them", "Rustig skat 😂"],
          ["them", "Kyk op jou foon. Die nuwe kamera wys alles"],
          ["them", "Dis die buurman se kat"],
          ["me", "Ek gaan vanaand lekker slaap 😮‍💨"]
        ]
      },
      talk: {
        a: "Elmarie", b: "Pieter", bScene: "office", hook: "POV: jy hoor iets buite in die nag 😰",
        lines: [
          ["a", "Pieter, ek hoor iets buite."],
          ["a", "Die hond blaf, iemand is by die hek. Ek bel nou die polisie!", "shock"],
          ["b", "Rustig, skat. Kyk op jou foon."],
          ["b", "Die nuwe kamera wys alles. Dis die buurman se kat."],
          ["a", "O. Dis net die kat.", "calm"],
          ["b", "En as dit ooit nie die kat is nie, stuur die alarm dadelik gewapende reaksie."],
          ["a", "Ek gaan vanaand lekker slaap.", "happy"]
        ]
      },
      end: { big: "Slaap rustig.", small: "Alarm, kameras en gewapende reaksie.", cta: "Gratis kwotasie op WhatsApp" },
      copy: {
        primary: "'n Inbraak kos jou jou TV, jou skootrekenaar, nuwe slotte, die versekering se bybetaling en weke se slaap. 'n Alarm met gewapende reaksie kos omtrent R400 per maand. Dis omtrent R13 per dag. 🏠\n\nStuur vir ons 'n WhatsApp vir 'n gratis kwotasie van 'n ervare BouReg vakman.",
        headline: "R13 per dag vir 'n rustige nag",
        caption: "Wie slaap ook nie rustig as hy weg is nie? 🙋‍♀️"
      }
    },
    en: {
      note: {
        title: "Security system vs. a break-in",
        groups: [
          { head: "If they break in:", bad: true, items: [
            "Your TV, laptop and jewellery",
            "A broken window and new locks",
            "Your insurance excess",
            "Weeks of nights you don't sleep well"
          ] },
          { head: "Alarm and armed response:", bad: false, items: [
            "About R400 a month",
            "Often a discount on your insurance"
          ] }
        ],
        callout: "That's about R13 a day for a quiet night"
      },
      chat: {
        name: "Pieter", emoji: "🏠", status: "online", type: "Message",
        msgs: [
          ["me", "I hear something outside"],
          ["me", "Pieter"],
          ["me", "Someone's at the gate 😰"],
          ["me", "The dog won't stop barking"],
          ["me", "I'm calling the police"],
          ["me", "PIETER"],
          ["them", "Relax babe 😂"],
          ["them", "Check your phone. The new camera shows everything"],
          ["them", "It's the neighbour's cat"],
          ["me", "I'm sleeping well tonight 😮‍💨"]
        ]
      },
      talk: {
        a: "Elmarie", b: "Pieter", bScene: "office", hook: "POV: you hear something outside at night 😰",
        lines: [
          ["a", "Pieter, I hear something outside."],
          ["a", "The dog is barking, someone's at the gate. I'm calling the police!", "shock"],
          ["b", "Relax, babe. Check your phone."],
          ["b", "The new camera shows everything. It's the neighbour's cat."],
          ["a", "Oh. It's just the cat.", "calm"],
          ["b", "And if it's ever not the cat, the alarm sends armed response right away."],
          ["a", "I'm sleeping well tonight.", "happy"]
        ]
      },
      end: { big: "Sleep well.", small: "Alarms, cameras and armed response.", cta: "Free quote on WhatsApp" },
      copy: {
        primary: "A break-in costs you your TV, your laptop, new locks, the insurance excess and weeks of sleep. An alarm with armed response costs about R400 a month. That's about R13 a day. 🏠\n\nSend us a WhatsApp for a free quote from an experienced BouReg pro.",
        headline: "R13 a day for a quiet night",
        caption: "Who else can't sleep when he's away? 🙋‍♀️"
      }
    }
  }
};
