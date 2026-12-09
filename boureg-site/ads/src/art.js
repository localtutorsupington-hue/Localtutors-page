/* Hand-drawn style SVG art for the ad pack. Plain functions that return SVG strings. */
window.ART = (function () {
  var INK = "#1E2320";

  /* ---------- Round pictures for the notes ads (300 x 300) ---------- */
  function noteArt(kind) {
    if (kind === "leak") return '<svg viewBox="0 0 300 300">' +
      '<rect width="300" height="300" fill="#DCEBF5"/>' +
      '<rect x="0" y="0" width="300" height="200" fill="#EAF3F9"/>' +
      '<path d="M0 200h300" stroke="#B9D3E6" stroke-width="3"/>' +
      // wall tiles
      '<g stroke="#D3E4F0" stroke-width="2"><path d="M0 50h300M0 100h300M0 150h300M75 0v200M150 0v200M225 0v200"/></g>' +
      // tap
      '<rect x="0" y="78" width="58" height="34" rx="6" fill="#AEB9C2" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M54 80h80c26 0 40 16 40 40v22h-34v-20c0-6-4-10-10-10H54z" fill="#C9D2D9" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="88" y="52" width="16" height="30" fill="#AEB9C2" stroke="' + INK + '" stroke-width="4"/>' +
      '<rect x="66" y="42" width="60" height="16" rx="8" fill="#C9D2D9" stroke="' + INK + '" stroke-width="4"/>' +
      // drops
      '<path d="M157 156c0 0-10 13-10 20a10 10 0 0 0 20 0c0-7-10-20-10-20z" fill="#3B8FD9" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M157 196c0 0-8 10-8 15a8 8 0 0 0 16 0c0-5-8-15-8-15z" fill="#3B8FD9" stroke="' + INK + '" stroke-width="3"/>' +
      // puddle and coins
      '<ellipse cx="160" cy="252" rx="92" ry="18" fill="#7DB8E8" stroke="' + INK + '" stroke-width="3"/>' +
      '<ellipse cx="128" cy="250" rx="20" ry="7" fill="#E2A03F" stroke="' + INK + '" stroke-width="3"/>' +
      '<ellipse cx="196" cy="256" rx="20" ry="7" fill="#E2A03F" stroke="' + INK + '" stroke-width="3"/>' +
      '<text x="196" y="262" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="12" fill="' + INK + '">R</text>' +
      '<text x="128" y="256" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="12" fill="' + INK + '">R</text>' +
      '</svg>';
    if (kind === "solar") return '<svg viewBox="0 0 300 300">' +
      '<rect width="300" height="300" fill="#CFE6F7"/>' +
      '<circle cx="232" cy="70" r="30" fill="#F6C343" stroke="' + INK + '" stroke-width="4"/>' +
      '<g stroke="#E2A03F" stroke-width="6" stroke-linecap="round"><path d="M232 22v-12M232 130v-12M184 70h-12M292 70h-12M198 36l-8-8M274 112l-8-8M266 36l8-8M190 112l8-8"/></g>' +
      '<rect x="0" y="240" width="300" height="60" fill="#9CC27A"/>' +
      // house
      '<path d="M50 240V160h170v80z" fill="#FFFBF4" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M34 166l101-72 101 72z" fill="#B4472A" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      // panels on roof
      '<g transform="skewX(-0)"><path d="M78 150l34-25h56l-26 25z" fill="#24406B" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M95 138h56M104 131l-17 12M126 125l-20 25M146 125l-18 25" stroke="#8FB3E0" stroke-width="2"/></g>' +
      '<rect x="88" y="190" width="36" height="30" fill="#FBE7A6" stroke="' + INK + '" stroke-width="4"/>' +
      '<rect x="150" y="186" width="34" height="54" fill="#55613F" stroke="' + INK + '" stroke-width="4"/>' +
      '</svg>';
    // security
    return '<svg viewBox="0 0 300 300">' +
      '<rect width="300" height="300" fill="#2C3550"/>' +
      '<circle cx="62" cy="62" r="24" fill="#F3EADC"/><circle cx="74" cy="54" r="22" fill="#2C3550"/>' +
      '<g fill="#F3EADC"><circle cx="210" cy="40" r="2.5"/><circle cx="250" cy="76" r="2"/><circle cx="160" cy="28" r="2"/></g>' +
      '<rect x="0" y="244" width="300" height="56" fill="#3E4A35"/>' +
      '<path d="M60 244v-92h180v92z" fill="#E9DFCF" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M44 158l106-70 106 70z" fill="#8E3720" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="88" y="176" width="40" height="34" fill="#F6C343" stroke="' + INK + '" stroke-width="4"/>' +
      '<rect x="168" y="186" width="36" height="58" fill="#55613F" stroke="' + INK + '" stroke-width="4"/>' +
      // camera with light cone
      '<path d="M222 166l70 60v-56z" fill="#F6C343" opacity=".28"/>' +
      '<rect x="206" y="156" width="30" height="18" rx="4" fill="#FFFBF4" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="232" cy="165" r="4" fill="#D64545"/>' +
      // shield
      '<path d="M150 112l26 10v18c0 16-11 28-26 33-15-5-26-17-26-33v-18z" fill="#55613F" stroke="#FFFBF4" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M139 141l8 8 15-17" stroke="#FFFBF4" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';
  }

  /* ---------- Video scenes (1000 x 760) ---------- */
  function scene(kind, opts) {
    opts = opts || {};
    var dark = opts.dark;
    if (kind === "kitchen") {
      var wall = dark ? "#3A3530" : "#F3EADC", cab = dark ? "#4B443D" : "#FFFBF4", top = dark ? "#2E2A26" : "#C9B59A";
      return '<rect width="1000" height="760" fill="' + wall + '"/>' +
        // wall cupboards
        '<g stroke="' + INK + '" stroke-width="5" fill="' + cab + '"><rect x="40" y="40" width="300" height="180" rx="6"/><rect x="660" y="40" width="300" height="180" rx="6"/></g>' +
        '<path d="M190 40v180M810 40v180" stroke="' + INK + '" stroke-width="5"/>' +
        '<g stroke="' + INK + '" stroke-width="6" stroke-linecap="round"><path d="M170 150v40M210 150v40M790 150v40M830 150v40"/></g>' +
        // window
        '<rect x="390" y="50" width="220" height="170" rx="6" fill="' + (dark ? "#1E2433" : "#BFE0F2") + '" stroke="' + INK + '" stroke-width="5"/>' +
        '<path d="M500 50v170M390 135h220" stroke="' + INK + '" stroke-width="5"/>' +
        // counter
        '<rect x="0" y="520" width="1000" height="26" fill="' + top + '" stroke="' + INK + '" stroke-width="5"/>' +
        '<rect x="0" y="546" width="1000" height="214" fill="' + (dark ? "#3F3933" : "#E7D9C2") + '"/>' +
        // ceiling lamp
        '<path d="M500 0v20" stroke="' + INK + '" stroke-width="4"/>' +
        (dark ? '' : '<circle cx="500" cy="30" r="0" />') +
        (opts.lit ? '<path d="M380 0h240l-40 60H420z" fill="#FFE7A0" opacity=".55"/>' : '');
    }
    if (kind === "lounge") {
      return '<rect width="1000" height="760" fill="#2A2F45"/>' +
        '<rect x="80" y="70" width="300" height="250" rx="6" fill="#0F1424" stroke="' + INK + '" stroke-width="5"/>' +
        '<path d="M230 70v250M80 195h300" stroke="#3B4363" stroke-width="5"/>' +
        '<circle cx="320" cy="120" r="16" fill="#E9E3D2"/>' +
        // gate silhouette in window
        '<path d="M96 300v-50M126 300v-50M156 300v-50M186 300v-50M96 262h90" stroke="#3B4363" stroke-width="5"/>' +
        // lamp glow
        '<circle cx="840" cy="250" r="190" fill="#F6C343" opacity=".14"/>' +
        '<path d="M800 180h80l-20 70h-40z" fill="#F6C343" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M840 250v250M800 500h80" stroke="' + INK + '" stroke-width="6"/>' +
        '<rect x="0" y="560" width="1000" height="200" fill="#5A4636"/>';
    }
    if (kind === "shower") {
      var tiles = "";
      for (var y = 0; y < 760; y += 95) tiles += '<path d="M0 ' + y + 'h1000" stroke="#C7DFEC" stroke-width="4"/>';
      for (var x = 0; x < 1000; x += 125) tiles += '<path d="M' + x + ' 0v760" stroke="#C7DFEC" stroke-width="4"/>';
      return '<rect width="1000" height="760" fill="#E3F0F7"/>' + tiles +
        // shower head and water
        '<path d="M860 0v90h-60" stroke="#8C99A3" stroke-width="12" fill="none" stroke-linecap="round"/>' +
        '<rect x="740" y="80" width="90" height="26" rx="10" fill="#AEB9C2" stroke="' + INK + '" stroke-width="5"/>' +
        '<g stroke="#7DB8E8" stroke-width="5" stroke-linecap="round"><path d="M752 130v60M772 140v80M792 128v70M812 145v60"/></g>' +
        // steam
        '<g stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" fill="none" opacity=".8"><path d="M90 200c30-30 0-60 30-90"/><path d="M160 260c30-30 0-60 30-90"/></g>';
    }
    if (kind === "roof") {
      return '<rect width="1000" height="760" fill="#BFE0F7"/>' +
        '<circle cx="860" cy="110" r="70" fill="#F6C343" stroke="' + INK + '" stroke-width="5"/>' +
        '<g fill="#FFFFFF"><ellipse cx="200" cy="120" rx="90" ry="34"/><ellipse cx="270" cy="100" rx="70" ry="40"/></g>' +
        // panels behind him
        '<g transform="translate(40 430)"><path d="M0 120l120-120h280l-120 120z" fill="#24406B" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M60 60h280M93 27h280M160 0l-120 120M253 0l-120 120" stroke="#8FB3E0" stroke-width="3"/></g>' +
        '<g transform="translate(560 430)"><path d="M0 120l120-120h280l-120 120z" fill="#24406B" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M60 60h280M93 27h280M160 0l-120 120M253 0l-120 120" stroke="#8FB3E0" stroke-width="3"/></g>' +
        '<rect x="0" y="560" width="1000" height="200" fill="#B4472A"/>' +
        '<g stroke="#8E3720" stroke-width="5"><path d="M0 610h1000M0 660h1000M0 710h1000"/></g>';
    }
    // office
    return '<rect width="1000" height="760" fill="#E6E9E4"/>' +
      '<rect x="620" y="60" width="300" height="260" rx="6" fill="#BFE0F2" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M770 60v260M620 190h300" stroke="' + INK + '" stroke-width="5"/>' +
      '<g transform="translate(90 330)"><rect x="0" y="120" width="90" height="100" rx="8" fill="#B4472A" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M45 120c-40-40-50-90-10-120M45 120c30-50 70-70 90-60M45 120c-10-60 10-100 40-110" stroke="#55613F" stroke-width="12" fill="none" stroke-linecap="round"/></g>' +
      '<rect x="0" y="600" width="1000" height="160" fill="#8C7A64"/>';
  }

  /* ---------- People (drawn in a 1000 x 760 tile, centred) ---------- */
  // who: "her" or "him". look: per-person colours and props. mood: worried | calm | happy | shock
  function person(who, look, mood) {
    var skin = look.skin, s = "";
    var cx = 500, hy = 330;
    // body
    if (who === "her") {
      s += '<path d="M' + (cx - 110) + ' 560c-170 20-210 110-220 200h660c-10-90-50-180-220-200z" fill="' + look.top + '" stroke="' + INK + '" stroke-width="6"/>';
      s += '<path d="M' + (cx - 48) + ' 470v80c0 26 96 26 96 0v-80z" fill="' + skin + '" stroke="' + INK + '" stroke-width="6"/>';
      s += '<path d="M' + (cx - 70) + ' 560c30 46 110 46 140 0" fill="none" stroke="' + INK + '" stroke-width="6"/>';
      // hair behind
      s += '<path d="M' + (cx - 165) + ' ' + (hy + 10) + 'c-10-150 70-220 165-220s175 70 165 220c-4 90 10 170 30 210h-390c20-40 34-120 30-210z" fill="' + look.hair + '" stroke="' + INK + '" stroke-width="6"/>';
    } else {
      if (look.bare) {
        s += '<path d="M' + (cx - 120) + ' 560c-170 20-210 110-220 200h680c-10-90-50-180-220-200z" fill="' + skin + '" stroke="' + INK + '" stroke-width="6"/>';
        // towel around neck
        s += '<path d="M' + (cx - 120) + ' 540c40 60 200 60 240 0l20 40c-60 70-220 70-280 0z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
        s += '<path d="M' + (cx - 100) + ' 580v120h60v-100z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
      } else {
        s += '<path d="M' + (cx - 120) + ' 560c-170 20-210 110-220 200h680c-10-90-50-180-220-200z" fill="' + look.top + '" stroke="' + INK + '" stroke-width="6"/>';
        if (look.collar) s += '<path d="M' + (cx - 70) + ' 548l70 70 70-70" fill="#FFFFFF" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>' +
          '<path d="M' + cx + ' 618l-16 110h32z" fill="#B4472A" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
      }
      s += '<path d="M' + (cx - 52) + ' 470v80c0 26 104 26 104 0v-80z" fill="' + skin + '" stroke="' + INK + '" stroke-width="6"/>';
    }
    // head group (bobs while speaking)
    s += '<g class="head">';
    // ears
    s += '<ellipse cx="' + (cx - 140) + '" cy="' + (hy + 10) + '" rx="22" ry="32" fill="' + skin + '" stroke="' + INK + '" stroke-width="6"/>';
    s += '<ellipse cx="' + (cx + 140) + '" cy="' + (hy + 10) + '" rx="22" ry="32" fill="' + skin + '" stroke="' + INK + '" stroke-width="6"/>';
    if (who === "her") s += '<circle cx="' + (cx - 142) + '" cy="' + (hy + 52) + '" r="10" fill="#E2A03F" stroke="' + INK + '" stroke-width="4"/><circle cx="' + (cx + 142) + '" cy="' + (hy + 52) + '" r="10" fill="#E2A03F" stroke="' + INK + '" stroke-width="4"/>';
    // face
    s += '<ellipse cx="' + cx + '" cy="' + hy + '" rx="140" ry="160" fill="' + skin + '" stroke="' + INK + '" stroke-width="6"/>';
    // hair front
    if (who === "her") {
      s += '<path d="M' + (cx - 142) + ' ' + (hy - 20) + 'c0-110 60-150 142-150s150 50 140 150c-60-10-120-40-150-90-20 50-70 80-132 90z" fill="' + look.hair + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
    } else if (look.towelHead) {
      s += '<path d="M' + (cx - 150) + ' ' + (hy - 40) + 'c-10-120 60-170 150-170s170 50 150 170c-40-30-100-44-150-44s-110 14-150 44z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>' +
        '<path d="M' + (cx - 60) + ' ' + (hy - 150) + 'c40 30 90 40 140 30" fill="none" stroke="' + INK + '" stroke-width="5"/>';
    } else if (look.cap) {
      s += '<path d="M' + (cx - 145) + ' ' + (hy - 78) + 'c0-90 60-120 145-120s145 30 145 120z" fill="' + look.cap + '" stroke="' + INK + '" stroke-width="6"/>' +
        '<path d="M' + (cx - 10) + ' ' + (hy - 78) + 'h210c10 0 10 24-10 24h-200z" fill="' + look.cap + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
    } else {
      s += '<path d="M' + (cx - 145) + ' ' + (hy - 10) + 'c-10-120 50-170 145-170s160 50 145 170c-20-50-60-70-100-76-40 30-120 40-190 76z" fill="' + look.hair + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
    }
    if (look.beard) s += '<path d="M' + (cx - 130) + ' ' + (hy + 40) + 'c10 110 70 150 130 150s120-40 130-150c-30 40-70 50-130 50s-100-10-130-50z" fill="' + look.hair + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round"/>';
    if (look.drops) s += '<g fill="#7DB8E8" stroke="' + INK + '" stroke-width="3"><path d="M' + (cx + 170) + ' ' + (hy - 70) + 'c0 0-12 16-12 24a12 12 0 0 0 24 0c0-8-12-24-12-24z"/><path d="M' + (cx - 190) + ' ' + (hy - 20) + 'c0 0-10 13-10 20a10 10 0 0 0 20 0c0-7-10-20-10-20z"/></g>';
    // brows
    var bw = mood === "worried" ? ["M" + (cx - 90) + " " + (hy - 40) + "l60 -14", "M" + (cx + 90) + " " + (hy - 40) + "l-60 -14"]
      : mood === "shock" ? ["M" + (cx - 92) + " " + (hy - 66) + "q32 -16 64 0", "M" + (cx + 92) + " " + (hy - 66) + "q-32 -16 -64 0"]
      : ["M" + (cx - 92) + " " + (hy - 50) + "q32 -12 64 0", "M" + (cx + 92) + " " + (hy - 50) + "q-32 -12 -64 0"];
    if (mood === "worried") bw = ["M" + (cx - 92) + " " + (hy - 46) + "l62 -16", "M" + (cx + 92) + " " + (hy - 46) + "l-62 -16"];
    s += '<path d="' + bw[0] + '" stroke="' + INK + '" stroke-width="9" stroke-linecap="round" fill="none"/>';
    s += '<path d="' + bw[1] + '" stroke="' + INK + '" stroke-width="9" stroke-linecap="round" fill="none"/>';
    // eyes (blink by scaling)
    var er = mood === "shock" ? 17 : 14;
    s += '<g class="eyes"><ellipse cx="' + (cx - 58) + '" cy="' + (hy - 8) + '" rx="' + er + '" ry="' + (er + 4) + '" fill="' + INK + '"/>' +
      '<ellipse cx="' + (cx + 58) + '" cy="' + (hy - 8) + '" rx="' + er + '" ry="' + (er + 4) + '" fill="' + INK + '"/></g>';
    // cheeks
    s += '<ellipse cx="' + (cx - 92) + '" cy="' + (hy + 50) + '" rx="26" ry="14" fill="#E07A5F" opacity=".35"/><ellipse cx="' + (cx + 92) + '" cy="' + (hy + 50) + '" rx="26" ry="14" fill="#E07A5F" opacity=".35"/>';
    // nose
    s += '<path d="M' + cx + ' ' + (hy + 4) + 'q-14 34 6 40" stroke="' + INK + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    // mouths: closed shape depends on mood; open is shown while speaking
    var closed = mood === "worried" ? "M" + (cx - 36) + " " + (hy + 92) + "q36 -18 72 0"
      : mood === "shock" ? "M" + (cx - 18) + " " + (hy + 88) + "a18 22 0 1 0 36 0a18 22 0 1 0 -36 0"
      : "M" + (cx - 46) + " " + (hy + 80) + "q46 40 92 0";
    s += '<path class="m-closed" d="' + closed + '" stroke="' + INK + '" stroke-width="8" fill="' + (mood === "shock" ? INK : "none") + '" stroke-linecap="round"/>';
    s += '<g class="m-open" style="display:none"><path d="M' + (cx - 44) + ' ' + (hy + 78) + 'q44 -10 88 0q-4 52 -44 52t-44 -52z" fill="#5A1E14" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/>' +
      '<path d="M' + (cx - 24) + ' ' + (hy + 112) + 'q24 -14 48 0q-6 16 -24 16t-24 -16z" fill="#E07A5F"/></g>';
    s += '</g>';
    return s;
  }

  return { noteArt: noteArt, scene: scene, person: person };
})();
