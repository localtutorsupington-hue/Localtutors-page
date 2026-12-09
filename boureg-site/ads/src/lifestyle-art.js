/* Illustrated scenes for the lifestyle ads (1080 x 860). Each returns an <svg> string. */
window.LIFE = (function () {
  var INK = "#1E2320";
  function rnd(seed) { var s = seed; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function svg(defs, body) {
    return '<svg viewBox="0 0 1080 860" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>' + defs + "</defs>" + body + "</svg>";
  }

  /* Security: a family home at night, one warm window: mom reading to her child, camera and alarm keeping watch */
  function security() {
    var r = rnd(7), stars = "";
    for (var i = 0; i < 70; i++) stars += '<circle cx="' + (r() * 1080).toFixed(0) + '" cy="' + (r() * 380).toFixed(0) + '" r="' + (r() * 2.4 + .6).toFixed(1) + '" fill="#fff" opacity="' + (r() * .6 + .25).toFixed(2) + '"/>';
    var defs = '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1530"/><stop offset="1" stop-color="#2A3B66"/></linearGradient>' +
      '<linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE2A0"/><stop offset="1" stop-color="#F2A845"/></linearGradient>' +
      '<radialGradient id="spill" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#F6C065" stop-opacity=".45"/><stop offset="1" stop-color="#F6C065" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF3C8" stop-opacity=".9"/><stop offset="1" stop-color="#FFF3C8" stop-opacity="0"/></radialGradient>';
    var b = '<rect width="1080" height="860" fill="url(#sky)"/>' + stars +
      // moon
      '<circle cx="900" cy="130" r="62" fill="#F4ECD6"/><circle cx="928" cy="112" r="58" fill="#13204A"/>' +
      // far houses
      '<path d="M0 560V470l90-60 90 60v-20h60v-40l80 50h120l70-60 80 60h90l90-70 110 80h200V560z" fill="#17244A"/>' +
      '<g fill="#22325E"><rect x="40" y="490" width="30" height="34"/><rect x="560" y="500" width="26" height="30"/></g>' +
      // the house
      '<path d="M150 470L470 250l320 220z" fill="#1A2342"/>' +
      '<rect x="190" y="460" width="560" height="320" fill="#2E3A60"/>' +
      '<path d="M190 460h560v14H190z" fill="#1A2342" opacity=".6"/>' +
      // lit window: mom on the edge of the bed reading to her child
      '<rect x="240" y="510" width="400" height="250" rx="6" fill="url(#win)"/>' +
      '<g fill="#5A2A12">' +
        '<rect x="270" y="690" width="340" height="70"/>' +                                       // bed base
        '<rect x="568" y="610" width="34" height="90" rx="10"/>' +                                // headboard
        '<ellipse cx="535" cy="650" rx="30" ry="27"/>' +                                          // child's head on the pillow
        '<path d="M300 694c30-34 160-40 212-14l6 20H300z"/>' +                                  // child under the blanket
        '<circle cx="356" cy="586" r="28"/><circle cx="334" cy="566" r="16"/>' +                  // mom's head and bun
        '<path d="M330 610c-26 18-34 60-30 92h96c2-30-4-70-30-92z"/>' +                         // mom's body
        '<path d="M380 636l70-14 6 34-70 12z"/>' +                                                 // book
      '</g>' +
      '<path d="M460 640l-60 10" stroke="#5A2A12" stroke-width="16" stroke-linecap="round"/>' +   // arm holding the book
      '<rect x="240" y="510" width="400" height="250" rx="6" fill="none" stroke="#1A2342" stroke-width="16"/>' +
      '<path d="M600 510v250" stroke="#1A2342" stroke-width="10"/>' +
      // door
      '<rect x="670" y="580" width="56" height="200" fill="#1A2342"/><circle cx="714" cy="680" r="5" fill="#E2A03F"/>' +
      // security light + camera on the corner
      '<circle cx="745" cy="500" r="90" fill="url(#lamp)"/><rect x="730" y="488" width="34" height="22" rx="4" fill="#EDE7DA"/>' +
      '<g transform="translate(198 486)"><rect x="-6" y="-4" width="12" height="20" fill="#C9CED8"/><path d="M2 0h44l6 18H8z" fill="#EEF1F5"/><circle cx="46" cy="11" r="6" fill="#273150"/><circle cx="18" cy="8" r="3.6" fill="#FF3B30"/></g>' +
      // light on the lawn
      '<ellipse cx="440" cy="800" rx="300" ry="70" fill="url(#spill)"/>' +
      '<rect x="0" y="770" width="1080" height="90" fill="#16233F"/>' +
      '<ellipse cx="440" cy="790" rx="260" ry="30" fill="#F6C065" opacity=".18"/>' +
      // boundary wall, gate and a small armed response shield plaque
      '<rect x="0" y="742" width="80" height="118" fill="#0F1A33"/><rect x="820" y="742" width="260" height="118" fill="#0F1A33"/>' +
      '<g stroke="#0F1A33" stroke-width="8">' + (function () { var g = ""; for (var x = 96; x < 820; x += 34) g += '<path d="M' + x + ' 860V760"/>'; return g; })() + '<path d="M80 778h740"/></g>' +
      '<g transform="translate(905 770)"><path d="M0 0h70v40c0 28-35 44-35 44S0 68 0 40z" fill="#E2A03F"/><path d="M18 34l12 12 22-24" fill="none" stroke="#0F1A33" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      // shrubs
      '<g fill="#0E1830"><circle cx="40" cy="745" r="44"/><circle cx="1010" cy="740" r="56"/><circle cx="960" cy="752" r="40"/></g>';
    return svg(defs, b);
  }

  /* Solar: a dark street at dusk during a power cut, one house glowing, family at the table */
  function solar() {
    var defs = '<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B2A5C"/><stop offset=".55" stop-color="#B4472A"/><stop offset="1" stop-color="#F3A65A"/></linearGradient>' +
      '<linearGradient id="win2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7AE"/><stop offset="1" stop-color="#F5B04F"/></linearGradient>' +
      '<linearGradient id="pan" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2E4F86"/><stop offset=".6" stop-color="#1D3560"/><stop offset="1" stop-color="#F3A65A"/></linearGradient>' +
      '<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD98A" stop-opacity=".55"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>';
    var b = '<rect width="1080" height="860" fill="url(#dusk)"/>' +
      '<circle cx="180" cy="610" r="110" fill="#FFC76B" opacity=".9"/>' +
      // dark neighbours (power is off)
      '<path d="M0 640V520l110-80 110 80v120zM860 640V500l110-80 110 80v140z" fill="#2B1F33"/>' +
      '<g fill="#3B2C44"><rect x="40" y="560" width="50" height="44"/><rect x="900" y="540" width="50" height="44"/><rect x="990" y="540" width="50" height="44"/></g>' +
      // street lamp, off
      '<path d="M810 760V470h40" stroke="#2B1F33" stroke-width="12" fill="none"/><rect x="840" y="462" width="44" height="18" rx="6" fill="#3B2C44"/>' +
      // the house glowing
      '<ellipse cx="520" cy="600" rx="380" ry="260" fill="url(#glow)"/>' +
      '<path d="M220 480L520 290l300 190z" fill="#8E3720"/>' +
      // solar panels on the roof
      '<g transform="translate(330 345) skewX(-28)"><rect width="250" height="110" fill="url(#pan)" stroke="#162845" stroke-width="5"/>' +
      '<path d="M62 0v110M125 0v110M188 0v110M0 37h250M0 74h250" stroke="#8FB3E0" stroke-width="2.5" opacity=".8"/></g>' +
      '<rect x="250" y="470" width="540" height="300" fill="#E9D8C0"/><rect x="250" y="470" width="540" height="300" fill="#3B2A5C" opacity=".22"/>' +
      // big lit window: family at the table under a lamp
      '<rect x="300" y="530" width="300" height="190" rx="6" fill="url(#win2)"/>' +
      '<g fill="#7A3E1E" opacity=".92">' +
        '<path d="M450 530v34"/><path d="M428 564h44l-10-16h-24z"/>' +
        '<rect x="340" y="660" width="220" height="16" rx="4"/>' +
        '<circle cx="370" cy="610" r="22"/><path d="M345 660c0-30 8-34 25-34s25 4 25 34z"/>' +       // dad
        '<circle cx="530" cy="606" r="21"/><path d="M506 600c0-28 48-30 48 0l6 10c-14 4-46 4-54-10z"/><path d="M506 660c0-28 8-32 24-32s24 4 24 32z"/>' + // mom
        '<circle cx="452" cy="628" r="16"/><path d="M434 660c0-20 6-22 18-22s18 2 18 22z"/>' +       // child
      '</g>' +
      '<path d="M450 530v34" stroke="#7A3E1E" stroke-width="4"/>' +
      '<circle cx="450" cy="572" r="40" fill="#FFF3C8" opacity=".5"/>' +
      '<rect x="300" y="530" width="300" height="190" rx="6" fill="none" stroke="#5A2A18" stroke-width="12"/>' +
      '<rect x="650" y="560" width="90" height="90" rx="4" fill="url(#win2)" stroke="#5A2A18" stroke-width="10"/>' +
      '<path d="M695 560v90M650 605h90" stroke="#5A2A18" stroke-width="6"/>' +
      // stoep, lawn
      '<rect x="230" y="760" width="580" height="22" fill="#C9B39A"/>' +
      '<rect x="0" y="770" width="1080" height="90" fill="#3D4A2C"/>' +
      '<ellipse cx="520" cy="790" rx="320" ry="40" fill="#FFD98A" opacity=".22"/>';
    return svg(defs, b);
  }

  /* Leak / geyser: bath time with hot water, a happy child, mom's hand with a sponge */
  function leak() {
    var r = rnd(11), tiles = "", foam = "";
    for (var y = 0; y < 560; y += 90) tiles += '<path d="M0 ' + y + 'h1080" stroke="#CFE0E6" stroke-width="4"/>';
    for (var x = 0; x < 1080; x += 120) tiles += '<path d="M' + x + ' 0v560" stroke="#CFE0E6" stroke-width="4"/>';
    for (var i = 0; i < 46; i++) foam += '<circle cx="' + (190 + r() * 700).toFixed(0) + '" cy="' + (560 + r() * 40).toFixed(0) + '" r="' + (14 + r() * 26).toFixed(0) + '" fill="#FFFFFF" stroke="#DCE8EE" stroke-width="3"/>';
    var defs = '<linearGradient id="warm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1D6" stop-opacity=".9"/><stop offset="1" stop-color="#FFF1D6" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="tub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4ECF0"/></linearGradient>';
    var b = '<rect width="1080" height="860" fill="#EEF5F7"/>' + tiles +
      '<rect width="1080" height="860" fill="url(#warm)"/>' +
      // window with soft light
      '<rect x="80" y="70" width="220" height="260" rx="10" fill="#FFF6E2" stroke="#C9D8DE" stroke-width="10"/><path d="M190 70v260M80 200h220" stroke="#C9D8DE" stroke-width="8"/>' +
      // mixer tap and shower
      '<path d="M240 470v-130h70" stroke="#9AA6AE" stroke-width="14" fill="none" stroke-linecap="round"/><rect x="200" y="470" width="80" height="34" rx="12" fill="#B7C2CA" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M220 504v40c0 16 16 20 22 8" stroke="#9AA6AE" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      // towel rail with BouReg-coloured towel
      '<path d="M820 210h200" stroke="#9AA6AE" stroke-width="10" stroke-linecap="round"/><path d="M845 210h150v230h-150z" fill="#B4472A"/><path d="M845 390h150M845 410h150" stroke="#E2A03F" stroke-width="10"/>' +
      // steam
      '<g stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" fill="none" opacity=".85"><path d="M330 470c30-40-10-70 20-110"/><path d="M700 450c30-40-10-70 20-110"/><path d="M520 430c30-40-10-70 20-110"/></g>' +
      // child in the tub
      '<g><path d="M410 600c0-80 50-110 110-110s110 30 110 110z" fill="#F2C9A5" stroke="' + INK + '" stroke-width="5"/>' +   // shoulders
      '<circle cx="520" cy="430" r="92" fill="#F2C9A5" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M432 410c10-70 150-80 176-6-30-20-70-30-90-16-30-10-60 0-86 22z" fill="#5A3A26" stroke="' + INK + '" stroke-width="5"/>' +
      '<g fill="#FFFFFF" stroke="#DCE8EE" stroke-width="3"><circle cx="480" cy="352" r="26"/><circle cx="520" cy="340" r="30"/><circle cx="560" cy="354" r="24"/></g>' +
      '<path d="M478 430q14-14 28 0M534 430q14-14 28 0" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M488 468q32 34 64 0" fill="#9C3B26" stroke="' + INK + '" stroke-width="5"/>' +
      '<ellipse cx="462" cy="460" rx="18" ry="10" fill="#E07A5F" opacity=".45"/><ellipse cx="578" cy="460" rx="18" ry="10" fill="#E07A5F" opacity=".45"/>' +
      // arm up with rubber duck
      '<path d="M610 560c40-30 60-80 56-120" stroke="#F2C9A5" stroke-width="44" stroke-linecap="round" fill="none"/>' +
      '<g transform="translate(640 380)"><ellipse cx="30" cy="30" rx="44" ry="30" fill="#F6C343" stroke="' + INK + '" stroke-width="5"/><circle cx="10" cy="-4" r="24" fill="#F6C343" stroke="' + INK + '" stroke-width="5"/><path d="M-12 -2l-20 6 20 6z" fill="#E0762F" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/><circle cx="6" cy="-10" r="4" fill="' + INK + '"/></g></g>' +
      // water + foam
      '<rect x="150" y="580" width="780" height="40" fill="#BFE3F2"/>' + foam +
      // tub
      '<path d="M120 590h840v40c0 120-60 170-160 170H280c-100 0-160-50-160-170z" fill="url(#tub)" stroke="' + INK + '" stroke-width="6"/>' +
      '<rect x="100" y="575" width="880" height="34" rx="17" fill="#FFFFFF" stroke="' + INK + '" stroke-width="6"/>' +
      // mom's hand with a sponge, from the right
      '<path d="M1080 640c-80-10-150-10-200-40" stroke="#C98E68" stroke-width="64" stroke-linecap="round" fill="none"/>' +
      '<path d="M1080 610c-60 0-90 0-130 10" stroke="#55613F" stroke-width="70" fill="none"/>' +
      '<rect x="820" y="560" width="96" height="64" rx="18" fill="#F6C343" stroke="' + INK + '" stroke-width="5" transform="rotate(-12 868 592)"/>' +
      // floor
      '<rect x="0" y="800" width="1080" height="60" fill="#D7C6AE"/>';
    return svg(defs, b);
  }
  return { security: security, solar: solar, leak: leak };
})();
