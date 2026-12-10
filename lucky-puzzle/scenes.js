/* Lucky Puzzle — FROM MYSTERY EDITION. Level scenes: hand-crafted inline SVG art.
   ORIGINAL artwork only, inspired by the Netflix series FROM (mysterious town, talismans,
   bottle tree, creatures). No screenshots, no promotional images, no actor likenesses,
   no show character names — all residents are original archetypes with our own names/looks,
   and talisman symbols are our own original designs (circle + line motif), not traced copies.
   Every mistake is a real drawn element at a known position.
   Hotspot coordinates are PERCENTAGES of the 4:3 scene (x: 0-100, y: 0-100),
   r is the hotspot radius in % of scene width — taps stay accurate at any screen size.
   Scene viewBox is 800x600, so px/8 = x%, py/6 = y%. */
'use strict';

/* Original talisman design (our own): paper tag, circle with a vertical line and two ticks.
   rot=180 hangs it upside down — a mistake in this world. */
function tal(x, y, s, rot) {
  s = s || 1; rot = rot || 0;
  return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
    '<rect x="-22" y="-26" width="44" height="52" rx="4" fill="#fef3c7" stroke="#7c2d12" stroke-width="3"/>' +
    '<circle cx="0" cy="0" r="14" fill="none" stroke="#7c2d12" stroke-width="3"/>' +
    '<line x1="0" y1="-14" x2="0" y2="14" stroke="#7c2d12" stroke-width="3"/>' +
    '<line x1="-8" y1="-6" x2="8" y2="-6" stroke="#7c2d12" stroke-width="2.5"/>' +
    '<line x1="-8" y1="6" x2="8" y2="6" stroke="#7c2d12" stroke-width="2.5"/>' +
    '<circle cx="0" cy="-20" r="2.5" fill="#7c2d12"/></g>';
}
/* Original creature silhouette (our own): tall dark figure, pale eyes. */
function creature(x, y, s) {
  s = s || 1;
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" opacity="0.92">' +
    '<ellipse cx="0" cy="10" rx="16" ry="20" fill="#1f2937"/>' +
    '<rect x="-13" y="24" width="26" height="58" rx="10" fill="#1f2937"/>' +
    '<circle cx="-6" cy="6" r="3.5" fill="#f8fafc"/><circle cx="6" cy="6" r="3.5" fill="#f8fafc"/>' +
    '<path d="M-13 40 L-26 62 M13 40 L26 62" stroke="#1f2937" stroke-width="7" stroke-linecap="round"/></g>';
}

const LEVELS = [
{
  id: 1, name: 'The Town Street', emoji: '🚗',
  mistakes: [
    { x: 18.75, y: 50, r: 6, label: 'A creature standing in broad daylight!' },
    { x: 72.5, y: 72, r: 7, label: 'The car is facing the WRONG way!' },
    { x: 85, y: 42, r: 6, label: 'This house has NO talisman on its door!' }
  ],
  svg: `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mysterious town street in daytime">
  <rect width="800" height="600" fill="#bae6fd"/>
  <circle cx="110" cy="80" r="42" fill="#facc15"/><g stroke="#facc15" stroke-width="5"><line x1="110" y1="16" x2="110" y2="28"/><line x1="110" y1="132" x2="110" y2="144"/><line x1="46" y1="80" x2="58" y2="80"/><line x1="162" y1="80" x2="174" y2="80"/></g>
  <ellipse cx="350" cy="70" rx="80" ry="20" fill="#fff"/><ellipse cx="600" cy="50" rx="60" ry="16" fill="#fff"/>
  <rect y="380" width="800" height="220" fill="#4ade80"/>
  <rect y="380" width="800" height="220" fill="#86efac" opacity="0.4"/>
  <!-- houses left -->
  <g><rect x="40" y="220" width="150" height="160" fill="#fde68a" stroke="#92400e" stroke-width="4"/><polygon points="30,220 115,150 200,220" fill="#b45309"/><rect x="95" y="290" width="40" height="90" fill="#7c2d12"/><rect x="60" y="250" width="34" height="34" fill="#bae6fd" stroke="#92400e" stroke-width="3"/><rect x="140" y="250" width="34" height="34" fill="#bae6fd" stroke="#92400e" stroke-width="3"/>${tal(115, 288, 0.8)}</g>
  <g><rect x="210" y="250" width="120" height="130" fill="#fca5a5" stroke="#92400e" stroke-width="4"/><polygon points="202,250 270,195 338,250" fill="#7f1d1d"/><rect x="255" y="300" width="34" height="80" fill="#7c2d12"/><rect x="225" y="275" width="28" height="28" fill="#bae6fd" stroke="#92400e" stroke-width="3"/>${tal(272, 298, 0.8)}</g>
  <!-- houses right: MISTAKE 3 — this house has NO talisman on its door -->
  <g><rect x="620" y="210" width="150" height="170" fill="#a5b4fc" stroke="#92400e" stroke-width="4"/><polygon points="612,210 695,140 778,210" fill="#312e81"/><rect x="675" y="290" width="40" height="90" fill="#7c2d12"/><rect x="640" y="240" width="34" height="34" fill="#bae6fd" stroke="#92400e" stroke-width="3"/><rect x="716" y="240" width="34" height="34" fill="#bae6fd" stroke="#92400e" stroke-width="3"/><text x="695" y="275" font-size="13" text-anchor="middle" fill="#dc2626" font-weight="bold">no talisman!</text></g>
  <!-- town sign -->
  <g><rect x="330" y="300" width="12" height="90" fill="#78350f"/><rect x="270" y="260" width="140" height="46" rx="8" fill="#fef3c7" stroke="#78350f" stroke-width="4"/><text x="340" y="280" font-size="16" text-anchor="middle" font-weight="bold" fill="#7c2d12">WELCOME TO</text><text x="340" y="298" font-size="15" text-anchor="middle" font-weight="bold" fill="#7c2d12">TOWN →</text></g>
  <!-- road -->
  <rect y="440" width="800" height="120" fill="#374151"/>
  <g fill="#facc15"><rect x="60" y="495" width="60" height="10" rx="5"/><rect x="220" y="495" width="60" height="10" rx="5"/><rect x="380" y="495" width="60" height="10" rx="5"/><rect x="540" y="495" width="60" height="10" rx="5"/></g>
  <text x="420" y="480" font-size="20" text-anchor="middle" fill="#fff" font-weight="bold">ONE WAY →</text>
  <!-- MISTAKE 2: old car facing the WRONG way (front pointing left, against the arrow) -->
  <g><rect x="520" y="420" width="130" height="40" rx="14" fill="#2563eb"/><rect x="530" y="396" width="60" height="28" rx="8" fill="#2563eb"/><rect x="538" y="401" width="44" height="16" rx="5" fill="#bae6fd"/><circle cx="530" cy="424" r="6" fill="#fde68a"/><circle cx="552" cy="424" r="6" fill="#fde68a"/><circle cx="548" cy="462" r="13" fill="#111827"/><circle cx="548" cy="462" r="5" fill="#9ca3af"/><circle cx="622" cy="462" r="13" fill="#111827"/><circle cx="622" cy="462" r="5" fill="#9ca3af"/><text x="585" y="388" font-size="12" text-anchor="middle" fill="#dc2626" font-weight="bold">wrong way!</text></g>
  <!-- normal car facing right -->
  <g><rect x="80" y="460" width="120" height="36" rx="12" fill="#dc2626"/><rect x="110" y="438" width="56" height="26" rx="8" fill="#dc2626"/><rect x="118" y="443" width="40" height="15" rx="5" fill="#bae6fd"/><circle cx="188" cy="462" r="5" fill="#fde68a"/><circle cx="108" cy="498" r="12" fill="#111827"/><circle cx="172" cy="498" r="12" fill="#111827"/></g>
  <!-- MISTAKE 1: creature standing in daylight by the house -->
  ${creature(150, 300, 1.1)}
  <text x="150" y="270" font-size="12" text-anchor="middle" fill="#7c2d12" font-weight="bold">in daylight?!</text>
  <!-- trees, bushes, mailbox -->
  <g><rect x="440" y="330" width="14" height="60" fill="#78350f"/><circle cx="447" cy="310" r="34" fill="#16a34a"/><circle cx="424" cy="330" r="20" fill="#22c55e"/><circle cx="470" cy="330" r="20" fill="#22c55e"/></g>
  <g><rect x="480" y="400" width="10" height="40" fill="#78350f"/><rect x="440" y="380" width="52" height="26" rx="6" fill="#2563eb"/></g>
  <ellipse cx="300" cy="420" rx="40" ry="14" fill="#16a34a"/><ellipse cx="760" cy="410" rx="34" ry="12" fill="#16a34a"/>
  </svg>`
},
{
  id: 2, name: 'Colony House', emoji: '🏠',
  mistakes: [
    { x: 50, y: 18, r: 6, label: 'A talisman hung UPSIDE DOWN!' },
    { x: 70, y: 70, r: 5, label: 'A modern smartphone on the table!' },
    { x: 31, y: 80, r: 6, label: 'His shadow is a creature!' },
    { x: 85, y: 47, r: 5, label: 'The same red mug appears twice!' }
  ],
  svg: `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Colony House communal interior">
  <rect width="800" height="600" fill="#fef3c7"/>
  <rect width="800" height="360" fill="#fde68a"/>
  <rect y="360" width="800" height="240" fill="#92400e"/>
  <g stroke="#b45309" stroke-width="3" opacity="0.5"><line x1="0" y1="90" x2="800" y2="90"/><line x1="0" y1="180" x2="800" y2="180"/><line x1="0" y1="270" x2="800" y2="270"/></g>
  <!-- MISTAKE 1: talisman hung upside down on the wall -->
  ${tal(400, 110, 1.1, 180)}
  <text x="400" y="160" font-size="12" text-anchor="middle" fill="#dc2626" font-weight="bold">upside down!</text>
  ${tal(120, 110, 1)}${tal(680, 110, 1)}
  <!-- bunk beds -->
  <g><rect x="60" y="220" width="160" height="20" rx="6" fill="#78350f"/><rect x="60" y="300" width="160" height="20" rx="6" fill="#78350f"/><rect x="60" y="220" width="12" height="140" fill="#78350f"/><rect x="208" y="220" width="12" height="140" fill="#78350f"/><rect x="66" y="200" width="60" height="18" rx="8" fill="#fff"/><rect x="66" y="282" width="60" height="18" rx="8" fill="#bae6fd"/><rect x="150" y="200" width="60" height="18" rx="8" fill="#fca5a5"/></g>
  <g><rect x="580" y="220" width="160" height="20" rx="6" fill="#78350f"/><rect x="580" y="300" width="160" height="20" rx="6" fill="#78350f"/><rect x="580" y="220" width="12" height="140" fill="#78350f"/><rect x="728" y="220" width="12" height="140" fill="#78350f"/><rect x="586" y="200" width="60" height="18" rx="8" fill="#fde68a"/><rect x="586" y="282" width="60" height="18" rx="8" fill="#fff"/></g>
  <!-- long dining table -->
  <rect x="230" y="400" width="340" height="18" rx="8" fill="#78350f"/>
  <rect x="245" y="418" width="14" height="110" fill="#5b21b6"/><rect x="541" y="418" width="14" height="110" fill="#5b21b6"/>
  <!-- plates + mugs on table -->
  <ellipse cx="300" cy="398" rx="26" ry="8" fill="#fff"/><ellipse cx="400" cy="398" rx="26" ry="8" fill="#fff"/><ellipse cx="500" cy="398" rx="26" ry="8" fill="#fff"/>
  <g><rect x="330" y="382" width="20" height="16" rx="3" fill="#dc2626"/><path d="M350 386 Q360 390 350 394" stroke="#991b1b" stroke-width="3" fill="none"/></g>
  <!-- MISTAKE 2: smartphone on the table -->
  <g><rect x="548" y="380" width="24" height="40" rx="5" fill="#111827" transform="rotate(10 560 400)"/><rect x="552" y="386" width="16" height="28" rx="2" fill="#38bdf8" transform="rotate(10 560 400)"/></g>
  <!-- MISTAKE 4: the same red mug also on the shelf -->
  <rect x="620" y="180" width="110" height="12" rx="4" fill="#92400e"/>
  <g><rect x="660" y="162" width="20" height="18" rx="3" fill="#dc2626"/><path d="M680 166 Q690 171 680 176" stroke="#991b1b" stroke-width="3" fill="none"/></g>
  <text x="700" y="150" font-size="11" text-anchor="middle" fill="#dc2626" font-weight="bold">same mug!</text>
  <!-- residents: older man with grey beard, woman with apron -->
  <g><circle cx="320" cy="330" r="24" fill="#fcd9b8"/><path d="M296 332 Q320 300 344 332 L344 344 L296 344 Z" fill="#e5e7eb"/><path d="M306 348 Q320 366 334 348 L334 360 L306 360 Z" fill="#e5e7eb"/><circle cx="312" cy="328" r="3" fill="#000"/><circle cx="328" cy="328" r="3" fill="#000"/><path d="M320 350 L320 400" stroke="#374151" stroke-width="34" stroke-linecap="round"/></g>
  <g><circle cx="470" cy="330" r="24" fill="#fcd9b8"/><path d="M446 332 Q470 296 494 332 L494 350 L446 350 Z" fill="#7c2d12"/><circle cx="462" cy="328" r="3" fill="#000"/><circle cx="478" cy="328" r="3" fill="#000"/><path d="M470 350 L470 400" stroke="#16a34a" stroke-width="34" stroke-linecap="round"/><rect x="452" y="360" width="36" height="40" rx="6" fill="#fef3c7"/></g>
  <!-- young man + MISTAKE 3: his shadow on the floor is a creature -->
  <g><circle cx="180" cy="420" r="22" fill="#fcd9b8"/><path d="M158 422 Q180 392 202 422 L202 436 L158 436 Z" fill="#1f2937"/><circle cx="172" cy="418" r="3" fill="#000"/><circle cx="188" cy="418" r="3" fill="#000"/><path d="M180 440 L180 500" stroke="#2563eb" stroke-width="32" stroke-linecap="round"/></g>
  <g fill="#1f2937" opacity="0.55"><ellipse cx="250" cy="505" rx="34" ry="12"/><ellipse cx="250" cy="478" rx="12" ry="16"/><circle cx="244" cy="474" r="3" fill="#fef3c7"/><circle cx="256" cy="474" r="3" fill="#fef3c7"/><path d="M224 500 L208 522 M276 500 L292 522" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/></g>
  <!-- fireplace + candles -->
  <rect x="330" y="180" width="10" height="40" fill="#fef3c7"/><ellipse cx="335" cy="172" rx="5" ry="9" fill="#facc15"/>
  <rect x="450" y="180" width="10" height="40" fill="#fef3c7"/><ellipse cx="455" cy="172" rx="5" ry="9" fill="#facc15"/>
  <ellipse cx="400" cy="540" rx="240" ry="26" fill="#f87171"/><ellipse cx="400" cy="540" rx="160" ry="16" fill="#fca5a5"/>
  </svg>`
},
{
  id: 3, name: 'The Town Diner', emoji: '🍽️',
  mistakes: [
    { x: 68.75, y: 17, r: 6, label: 'The diner clock shows 13:75!' },
    { x: 43.75, y: 50, r: 5, label: 'A coffee cup floating in mid-air!' },
    { x: 18.75, y: 75, r: 6, label: 'This stool has only 3 legs!' },
    { x: 87.5, y: 30, r: 6, label: 'This window has NO talisman!' }
  ],
  svg: `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Town diner interior">
  <rect width="800" height="600" fill="#fef9c3"/>
  <rect width="800" height="340" fill="#fde68a"/>
  <rect y="340" width="800" height="260" fill="#78350f"/>
  <g stroke="#f59e0b" stroke-width="2" opacity="0.4"><line x1="0" y1="85" x2="800" y2="85"/><line x1="0" y1="170" x2="800" y2="170"/><line x1="0" y1="255" x2="800" y2="255"/><line x1="200" y1="0" x2="200" y2="340"/><line x1="400" y1="0" x2="400" y2="340"/><line x1="600" y1="0" x2="600" y2="340"/></g>
  <!-- menu board -->
  <rect x="240" y="60" width="320" height="140" rx="10" fill="#1f2937" stroke="#78350f" stroke-width="6"/>
  <text x="400" y="95" font-size="24" text-anchor="middle" fill="#facc15" font-weight="bold">— MENU —</text>
  <text x="400" y="125" font-size="17" text-anchor="middle" fill="#fff">Coffee … $2 &nbsp; Pie … $3</text>
  <text x="400" y="150" font-size="17" text-anchor="middle" fill="#fff">Eggs … $4 &nbsp; Soup … $3</text>
  <text x="400" y="178" font-size="15" text-anchor="middle" fill="#fca5a5">Open every day — stay safe</text>
  <!-- MISTAKE 1: clock showing 13:75 -->
  <circle cx="550" cy="100" r="42" fill="#fff" stroke="#1f2937" stroke-width="5"/>
  <text x="550" y="94" font-size="16" text-anchor="middle" font-weight="bold" fill="#dc2626">13:75</text>
  <text x="550" y="128" font-size="11" text-anchor="middle" fill="#6b7280">o'clock?</text>
  <line x1="550" y1="100" x2="550" y2="74" stroke="#1f2937" stroke-width="4"/><line x1="550" y1="100" x2="570" y2="110" stroke="#1f2937" stroke-width="4"/>
  <!-- windows with talismans, except MISTAKE 4 -->
  <rect x="60" y="80" width="130" height="130" rx="8" fill="#bae6fd" stroke="#78350f" stroke-width="6"/>
  <line x1="125" y1="80" x2="125" y2="210" stroke="#78350f" stroke-width="5"/><line x1="60" y1="145" x2="190" y2="145" stroke="#78350f" stroke-width="5"/>
  ${tal(125, 225, 0.9)}
  <rect x="640" y="80" width="130" height="130" rx="8" fill="#bae6fd" stroke="#78350f" stroke-width="6"/>
  <line x1="705" y1="80" x2="705" y2="210" stroke="#78350f" stroke-width="5"/><line x1="640" y1="145" x2="770" y2="145" stroke="#78350f" stroke-width="5"/>
  <text x="705" y="240" font-size="12" text-anchor="middle" fill="#dc2626" font-weight="bold">no talisman!</text>
  <!-- counter -->
  <rect x="60" y="340" width="680" height="90" fill="#9ca3af"/>
  <rect x="60" y="340" width="680" height="16" fill="#d1d5db"/>
  <rect x="60" y="430" width="680" height="120" fill="#7c2d12"/>
  <!-- kitchen hatch -->
  <rect x="300" y="230" width="200" height="110" rx="8" fill="#451a03" stroke="#78350f" stroke-width="5"/>
  <rect x="320" y="250" width="160" height="70" fill="#1f2937"/>
  <text x="400" y="290" font-size="18" text-anchor="middle" fill="#facc15" font-weight="bold">KITCHEN</text>
  <!-- MISTAKE 2: coffee cup floating above the counter -->
  <g><path d="M330 290 L370 290 L366 316 L334 316 Z" fill="#fff" stroke="#9ca3af" stroke-width="2"/><path d="M370 296 Q384 298 372 308" stroke="#9ca3af" stroke-width="4" fill="none"/><path d="M340 284 Q344 272 340 262 M356 284 Q360 272 356 262" stroke="#d1d5db" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  <text x="350" y="250" font-size="12" text-anchor="middle" fill="#dc2626" font-weight="bold">floating!</text>
  <!-- coffee pot + plates on counter -->
  <g><path d="M480 320 L520 320 L516 352 L484 352 Z" fill="#374151"/><path d="M520 328 Q536 330 522 342" stroke="#374151" stroke-width="5" fill="none"/></g>
  <ellipse cx="600" cy="348" rx="28" ry="8" fill="#fff"/><ellipse cx="660" cy="348" rx="28" ry="8" fill="#fff"/>
  <!-- stools: one normal, MISTAKE 3 — 3 legs -->
  <g><circle cx="450" cy="470" r="26" fill="#dc2626"/><rect x="444" y="494" width="10" height="70" fill="#78350f"/><rect x="470" y="494" width="10" height="70" fill="#78350f"/><rect x="418" y="494" width="10" height="70" fill="#78350f"/><rect x="452" y="494" width="10" height="70" fill="#78350f"/></g>
  <g><circle cx="150" cy="470" r="26" fill="#2563eb"/><rect x="144" y="494" width="10" height="70" fill="#78350f"/><rect x="172" y="494" width="10" height="70" fill="#78350f"/><rect x="122" y="494" width="10" height="70" fill="#78350f"/><text x="150" y="500" font-size="11" text-anchor="middle" fill="#fff" font-weight="bold">3?</text></g>
  <g><circle cx="300" cy="470" r="26" fill="#16a34a"/><rect x="294" y="494" width="10" height="70" fill="#78350f"/><rect x="320" y="494" width="10" height="70" fill="#78350f"/><rect x="268" y="494" width="10" height="70" fill="#78350f"/><rect x="302" y="494" width="10" height="70" fill="#78350f"/></g>
  <!-- jukebox -->
  <rect x="690" y="380" width="70" height="140" rx="30" fill="#7c3aed"/><circle cx="725" cy="430" r="18" fill="#facc15"/><rect x="705" y="460" width="40" height="30" rx="6" fill="#fff"/>
  <!-- rug -->
  <ellipse cx="400" cy="570" rx="200" ry="20" fill="#f87171"/>
  </svg>`
},
{
  id: 4, name: 'The Forest & Bottle Tree', emoji: '🌲',
  mistakes: [
    { x: 81, y: 30, r: 7, label: 'A tree growing the WRONG way — roots in the air!' },
    { x: 56, y: 37, r: 5, label: 'A plastic bottle on the bottle tree!' },
    { x: 75, y: 15, r: 6, label: 'TWO moons in the sky!' },
    { x: 25, y: 53, r: 6, label: 'Glowing eyes in the daytime fog!' },
    { x: 91, y: 21, r: 5, label: 'A mushroom growing on TOP of a pine tree!' }
  ],
  svg: `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dark forest with the bottle tree">
  <rect width="800" height="600" fill="#1e3a5f"/>
  <rect width="800" height="340" fill="#274b73"/>
  <circle cx="120" cy="80" r="30" fill="#e2e8f0"/><circle cx="112" cy="74" r="26" fill="#274b73"/>
  <!-- MISTAKE 3: two moons -->
  <circle cx="600" cy="90" r="30" fill="#e2e8f0"/><circle cx="592" cy="84" r="26" fill="#274b73"/>
  <circle cx="690" cy="70" r="22" fill="#fde68a"/>
  <text x="645" y="130" font-size="12" text-anchor="middle" fill="#fca5a5" font-weight="bold">two moons?!</text>
  <rect y="340" width="800" height="260" fill="#3f6212"/>
  <path d="M0 430 Q200 410 400 430 T800 430 L800 600 L0 600 Z" fill="#365314" opacity="0.6"/>
  <!-- fog -->
  <ellipse cx="200" cy="380" rx="180" ry="30" fill="#e2e8f0" opacity="0.25"/>
  <ellipse cx="600" cy="420" rx="200" ry="34" fill="#e2e8f0" opacity="0.22"/>
  <ellipse cx="420" cy="500" rx="240" ry="30" fill="#e2e8f0" opacity="0.18"/>
  <!-- tall dark trees -->
  <g><rect x="60" y="120" width="22" height="240" fill="#1f2937"/><polygon points="71,120 20,180 122,180" fill="#14532d"/><polygon points="71,80 30,140 112,140" fill="#14532d"/><polygon points="71,40 40,100 102,100" fill="#166534"/></g>
  <g><rect x="720" y="140" width="20" height="220" fill="#1f2937"/><polygon points="730,140 686,196 774,196" fill="#14532d"/><polygon points="730,100 694,152 766,152" fill="#166534"/></g>
  <g><rect x="330" y="180" width="18" height="180" fill="#1f2937"/><polygon points="339,180 300,230 378,230" fill="#14532d"/><polygon points="339,145 306,190 372,190" fill="#166534"/></g>
  <!-- MISTAKE 1: tree growing the wrong way — trunk up, roots in the air -->
  <g><rect x="640" y="200" width="20" height="70" fill="#1f2937"/><polygon points="640,200 660,200 676,164 624,164" fill="#1f2937"/><polygon points="650,164 610,120 690,120" fill="#14532d"/>
  <g stroke="#78350f" stroke-width="5" fill="none"><path d="M650 270 L628 296"/><path d="M650 270 L672 296"/><path d="M650 270 L650 300"/></g></g>
  <!-- bottle tree -->
  <g><rect x="440" y="200" width="18" height="160" fill="#78350f"/><path d="M449 230 L400 190 M449 230 L500 185 M449 270 L405 240 M449 270 L495 235" stroke="#78350f" stroke-width="8" fill="none"/>
  <g><rect x="392" y="160" width="14" height="30" rx="4" fill="#16a34a"/><rect x="494" y="156" width="14" height="30" rx="4" fill="#2563eb"/><rect x="398" y="212" width="14" height="30" rx="4" fill="#dc2626"/><rect x="488" y="208" width="14" height="30" rx="4" fill="#f59e0b"/>
  <!-- MISTAKE 2: a plastic water bottle among the glass bottles -->
  <rect x="442" y="150" width="16" height="34" rx="6" fill="#bae6fd" stroke="#0369a1" stroke-width="2"/><rect x="444" y="144" width="12" height="8" rx="2" fill="#0369a1"/><text x="450" y="130" font-size="11" text-anchor="middle" fill="#fca5a5" font-weight="bold">plastic!</text></g></g>
  <!-- path -->
  <path d="M360 600 L390 380 L430 380 L470 600 Z" fill="#a16207" opacity="0.7"/>
  <!-- MISTAKE 4: glowing eyes in the daytime fog -->
  <g><circle cx="190" cy="316" r="6" fill="#fef9c3"/><circle cx="214" cy="316" r="6" fill="#fef9c3"/><circle cx="190" cy="316" r="2.5" fill="#000"/><circle cx="214" cy="316" r="2.5" fill="#000"/><ellipse cx="202" cy="318" rx="34" ry="14" fill="#1f2937" opacity="0.35"/></g>
  <!-- MISTAKE 5: a mushroom growing on TOP of a tall pine tree -->
  <g><rect x="724" y="118" width="10" height="18" fill="#fef3c7"/><path d="M712 120 Q729 96 746 120 Z" fill="#dc2626"/><circle cx="722" cy="110" r="3" fill="#fff"/><circle cx="734" cy="114" r="2.5" fill="#fff"/></g>
  <!-- mushrooms + stones -->
  <g><rect x="560" y="500" width="10" height="16" fill="#fef3c7"/><path d="M548 502 Q565 480 582 502 Z" fill="#dc2626"/><circle cx="560" cy="494" r="3" fill="#fff"/><circle cx="570" cy="498" r="2.5" fill="#fff"/></g>
  <ellipse cx="300" cy="540" rx="22" ry="10" fill="#6b7280"/><ellipse cx="660" cy="540" rx="18" ry="9" fill="#6b7280"/>
  </svg>`
},
{
  id: 5, name: 'The Talisman Room', emoji: '🧿',
  mistakes: [
    { x: 31, y: 30, r: 6, label: 'This talisman symbol is drawn WRONG!' },
    { x: 68.75, y: 30, r: 6, label: 'A talisman hung upside down!' },
    { x: 50, y: 50, r: 5, label: 'A smartphone taped to the wall!' },
    { x: 81, y: 58, r: 5, label: 'This candle flame points DOWN!' },
    { x: 18.75, y: 75, r: 6, label: 'A torn talisman lying on the floor!' }
  ],
  svg: `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Room with walls covered in talismans">
  <rect width="800" height="600" fill="#451a03"/>
  <rect width="800" height="380" fill="#7c2d12"/>
  <rect y="380" width="800" height="220" fill="#292524"/>
  <!-- wall of talismans -->
  ${tal(100, 100, 1)}${tal(200, 90, 0.9)}${tal(300, 105, 1)}${tal(500, 95, 0.9)}${tal(650, 105, 1)}${tal(730, 90, 0.9)}
  ${tal(140, 210, 0.9)}${tal(330, 200, 1)}${tal(470, 210, 0.9)}${tal(610, 200, 1)}${tal(740, 210, 0.9)}
  ${tal(90, 310, 0.9)}${tal(250, 320, 1)}${tal(480, 310, 0.9)}${tal(700, 320, 1)}
  <!-- MISTAKE 1: one talisman symbol drawn wrong — an X inside the circle -->
  <g transform="translate(250 180)"><rect x="-22" y="-26" width="44" height="52" rx="4" fill="#fef3c7" stroke="#7c2d12" stroke-width="3"/><circle cx="0" cy="0" r="14" fill="none" stroke="#dc2626" stroke-width="3"/><line x1="-9" y1="-9" x2="9" y2="9" stroke="#dc2626" stroke-width="3"/><line x1="9" y1="-9" x2="-9" y2="9" stroke="#dc2626" stroke-width="3"/></g>
  <!-- MISTAKE 2: talisman hung upside down -->
  ${tal(550, 180, 1, 180)}
  <!-- MISTAKE 3: smartphone taped to the wall among the talismans -->
  <g><rect x="388" y="270" width="28" height="48" rx="6" fill="#111827" transform="rotate(-6 402 294)"/><rect x="392" y="276" width="20" height="34" rx="2" fill="#38bdf8" transform="rotate(-6 402 294)"/><rect x="384" y="262" width="36" height="12" rx="3" fill="#d1d5db" opacity="0.85" transform="rotate(-6 402 268)"/></g>
  <!-- table with candles -->
  <rect x="120" y="420" width="560" height="18" rx="8" fill="#78350f"/>
  <rect x="140" y="438" width="14" height="110" fill="#5b21b6"/><rect x="646" y="438" width="14" height="110" fill="#5b21b6"/>
  <g><rect x="160" y="380" width="16" height="42" fill="#fef3c7"/><ellipse cx="168" cy="370" rx="7" ry="11" fill="#facc15"/></g>
  <g><rect x="300" y="380" width="16" height="42" fill="#fef3c7"/><ellipse cx="308" cy="370" rx="7" ry="11" fill="#facc15"/></g>
  <g><rect x="460" y="380" width="16" height="42" fill="#fef3c7"/><ellipse cx="468" cy="370" rx="7" ry="11" fill="#facc15"/></g>
  <!-- MISTAKE 4: candle flame pointing DOWN -->
  <g><rect x="640" y="380" width="16" height="42" fill="#fef3c7"/><ellipse cx="648" cy="432" rx="7" ry="11" fill="#38bdf8"/><text x="648" y="470" font-size="11" text-anchor="middle" fill="#7dd3fc" font-weight="bold">blue flame?</text></g>
  <!-- papers, string, pins -->
  <rect x="200" y="440" width="90" height="60" rx="4" fill="#fef3c7" transform="rotate(-4 245 470)"/><line x1="210" y1="460" x2="280" y2="458" stroke="#9ca3af" stroke-width="2"/><line x1="210" y1="475" x2="280" y2="473" stroke="#9ca3af" stroke-width="2"/>
  <rect x="520" y="440" width="90" height="60" rx="4" fill="#fef3c7" transform="rotate(5 565 470)"/><line x1="530" y1="460" x2="600" y2="462" stroke="#9ca3af" stroke-width="2"/><line x1="530" y1="475" x2="600" y2="477" stroke="#9ca3af" stroke-width="2"/>
  <!-- MISTAKE 5: torn talisman on the floor -->
  <g transform="translate(150 450) rotate(-18)"><polygon points="-20,-24 20,-24 14,10 -8,24 -20,8" fill="#fef3c7" stroke="#7c2d12" stroke-width="3"/><circle cx="0" cy="-4" r="10" fill="none" stroke="#7c2d12" stroke-width="2.5"/><line x1="0" y1="-14" x2="0" y2="6" stroke="#7c2d12" stroke-width="2.5"/></g>
  <ellipse cx="400" cy="560" rx="220" ry="20" fill="#f87171" opacity="0.5"/>
  </svg>`
},
{
  id: 6, name: 'A House at Dusk', emoji: '🏚️',
  mistakes: [
    { x: 87.5, y: 50, r: 6, label: 'The door handle is in the MIDDLE of the door!' },
    { x: 18.75, y: 18, r: 6, label: 'The clock shows 25:00!' },
    { x: 37.5, y: 75, r: 6, label: 'A chair with FIVE legs!' },
    { x: 68.75, y: 33, r: 7, label: 'The mirror shows a forest, not the room!' },
    { x: 56, y: 72, r: 6, label: 'The child is reading the book upside down!' },
    { x: 75, y: 80, r: 6, label: 'The dog has TWO tails!' }
  ],
  svg: `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="House interior at dusk with a family">
  <rect width="800" height="600" fill="#f97316"/>
  <rect width="800" height="360" fill="#fdba74"/>
  <rect y="360" width="800" height="240" fill="#78350f"/>
  <!-- dusk windows -->
  <rect x="60" y="90" width="150" height="140" rx="8" fill="#f97316" stroke="#78350f" stroke-width="6"/>
  <line x1="135" y1="90" x2="135" y2="230" stroke="#78350f" stroke-width="5"/><line x1="60" y1="160" x2="210" y2="160" stroke="#78350f" stroke-width="5"/>
  <circle cx="180" cy="120" r="20" fill="#fde68a"/><path d="M80 210 Q130 190 180 210" stroke="#7c2d12" stroke-width="6" fill="none"/>
  ${tal(135, 245, 0.9)}
  <rect x="560" y="90" width="150" height="140" rx="8" fill="#f97316" stroke="#78350f" stroke-width="6"/>
  <line x1="635" y1="90" x2="635" y2="230" stroke="#78350f" stroke-width="5"/><line x1="560" y1="160" x2="710" y2="160" stroke="#78350f" stroke-width="5"/>
  <circle cx="590" cy="120" r="16" fill="#fde68a"/>
  ${tal(635, 245, 0.9)}
  <!-- MISTAKE 2: clock showing 25:00 -->
  <circle cx="150" cy="110" r="40" fill="#fff" stroke="#1f2937" stroke-width="5"/>
  <text x="150" y="104" font-size="16" text-anchor="middle" font-weight="bold" fill="#dc2626">25:00</text>
  <text x="150" y="136" font-size="11" text-anchor="middle" fill="#6b7280">o'clock?</text>
  <!-- MISTAKE 4: mirror showing a forest instead of the room -->
  <g><rect x="490" y="150" width="110" height="150" rx="55" fill="#14532d" stroke="#facc15" stroke-width="7"/>
  <rect x="520" y="200" width="12" height="80" fill="#78350f"/><polygon points="526,200 500,240 552,240" fill="#166534"/><rect x="560" y="210" width="12" height="70" fill="#78350f"/><polygon points="566,210 542,246 590,246" fill="#166534"/><ellipse cx="545" cy="280" rx="34" ry="10" fill="#16a34a"/></g>
  <!-- MISTAKE 1: door with handle in the middle -->
  <g><rect x="650" y="200" width="110" height="200" rx="8" fill="#5b21b6" stroke="#3b0764" stroke-width="5"/><rect x="665" y="220" width="80" height="70" rx="4" fill="#6d28d9"/><rect x="665" y="310" width="80" height="70" rx="4" fill="#6d28d9"/><circle cx="705" cy="300" r="9" fill="#facc15"/><circle cx="705" cy="300" r="3" fill="#78350f"/></g>
  <!-- sofa -->
  <rect x="60" y="400" width="220" height="70" rx="16" fill="#dc2626"/><rect x="60" y="360" width="40" height="60" rx="12" fill="#b91c1c"/><rect x="240" y="360" width="40" height="60" rx="12" fill="#b91c1c"/><rect x="60" y="470" width="220" height="16" fill="#991b1b"/>
  <!-- mother on sofa -->
  <g><circle cx="150" cy="330" r="24" fill="#fcd9b8"/><path d="M126 332 Q150 296 174 332 L174 350 L126 350 Z" fill="#7c2d12"/><circle cx="142" cy="328" r="3" fill="#000"/><circle cx="158" cy="328" r="3" fill="#000"/><path d="M150 350 L150 410" stroke="#16a34a" stroke-width="34" stroke-linecap="round"/></g>
  <!-- father standing -->
  <g><circle cx="380" cy="300" r="24" fill="#fcd9b8"/><path d="M356 302 Q380 272 404 302 L404 314 L356 314 Z" fill="#4b5563"/><circle cx="372" cy="298" r="3" fill="#000"/><circle cx="388" cy="298" r="3" fill="#000"/><path d="M380 320 L380 400" stroke="#2563eb" stroke-width="34" stroke-linecap="round"/><path d="M380 400 L368 460 M380 400 L392 460" stroke="#1f2937" stroke-width="10" stroke-linecap="round"/></g>
  <!-- MISTAKE 5: child reading a book upside down -->
  <g><circle cx="450" cy="400" r="20" fill="#fcd9b8"/><path d="M430 402 Q450 376 470 402 L470 414 L430 414 Z" fill="#f59e0b"/><circle cx="443" cy="398" r="3" fill="#000"/><circle cx="457" cy="398" r="3" fill="#000"/><path d="M450 418 L450 470" stroke="#ec4899" stroke-width="28" stroke-linecap="round"/>
  <g transform="rotate(180 450 445)"><rect x="425" y="430" width="50" height="30" rx="3" fill="#fff" stroke="#2563eb" stroke-width="2"/><line x1="450" y1="430" x2="450" y2="460" stroke="#2563eb" stroke-width="2"/><text x="437" y="450" font-size="10" font-weight="bold" fill="#2563eb">BOOK</text></g></g>
  <!-- MISTAKE 3: chair with five legs -->
  <g><rect x="255" y="420" width="90" height="12" rx="4" fill="#7c2d12"/><rect x="255" y="360" width="12" height="60" fill="#7c2d12"/><rect x="333" y="360" width="12" height="60" fill="#7c2d12"/><rect x="261" y="432" width="8" height="56" fill="#7c2d12"/><rect x="281" y="432" width="8" height="56" fill="#7c2d12"/><rect x="301" y="432" width="8" height="56" fill="#7c2d12"/><rect x="321" y="432" width="8" height="56" fill="#7c2d12"/><rect x="337" y="432" width="8" height="56" fill="#7c2d12"/></g>
  <!-- MISTAKE 6: dog with two tails -->
  <g><ellipse cx="600" cy="480" rx="34" ry="17" fill="#b45309"/><circle cx="632" cy="468" r="13" fill="#b45309"/><polygon points="626,456 630,444 636,455" fill="#b45309"/><path d="M568 476 Q548 460 558 444" stroke="#92400e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M570 488 Q552 484 544 470" stroke="#92400e" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="636" cy="465" r="2" fill="#000"/><path d="M580 494 L574 514 M606 494 L612 514" stroke="#92400e" stroke-width="6" stroke-linecap="round"/></g>
  <!-- rug + lamp -->
  <ellipse cx="400" cy="540" rx="240" ry="26" fill="#f87171"/><ellipse cx="400" cy="540" rx="160" ry="16" fill="#fca5a5"/>
  <g><rect x="700" y="420" width="60" height="10" rx="4" fill="#78350f"/><rect x="726" y="340" width="8" height="80" fill="#78350f"/><polygon points="706,340 746,340 736,300 716,300" fill="#f59e0b"/><circle cx="726" cy="352" r="8" fill="#fef9c3"/></g>
  </svg>`
},
{
  id: 7, name: 'The Town Residents', emoji: '👥',
  mistakes: [
    { x: 25, y: 50, r: 7, label: 'The sheriff is holding a frying pan!' },
    { x: 50, y: 47, r: 6, label: 'The doctor is wearing a chef’s hat!' },
    { x: 70, y: 60, r: 5, label: 'The child holds the talisman upside down!' },
    { x: 85, y: 78, r: 6, label: 'This resident has NO shadow!' },
    { x: 40, y: 78, r: 5, label: 'Two different shoes on one person!' },
    { x: 70, y: 20, r: 6, label: 'The diner sign says “DNIER”!' }
  ],
  svg: `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Group of original town residents outside the diner">
  <rect width="800" height="600" fill="#bae6fd"/>
  <circle cx="110" cy="70" r="38" fill="#facc15"/>
  <ellipse cx="400" cy="60" rx="80" ry="18" fill="#fff"/>
  <!-- diner building behind -->
  <rect x="60" y="120" width="680" height="220" fill="#fde68a" stroke="#92400e" stroke-width="5"/>
  <rect x="60" y="120" width="680" height="50" fill="#dc2626"/>
  <!-- MISTAKE 6: diner sign spelled DNIER -->
  <text x="400" y="155" font-size="32" text-anchor="middle" font-weight="bold" fill="#fff" letter-spacing="6">DNIER</text>
  <rect x="100" y="200" width="110" height="100" rx="8" fill="#bae6fd" stroke="#78350f" stroke-width="5"/>
  <rect x="590" y="200" width="110" height="100" rx="8" fill="#bae6fd" stroke="#78350f" stroke-width="5"/>
  ${tal(155, 312, 0.9)}${tal(645, 312, 0.9)}
  <rect x="350" y="220" width="100" height="120" fill="#7c2d12" stroke="#451a03" stroke-width="4"/>
  <circle cx="432" cy="282" r="5" fill="#facc15"/>
  <rect y="340" width="800" height="260" fill="#4ade80"/>
  <rect y="340" width="800" height="14" fill="#22c55e"/>
  <!-- MISTAKE 1: sheriff-type holding a frying pan -->
  <g><circle cx="200" cy="280" r="26" fill="#fcd9b8"/><path d="M174 282 Q200 246 226 282 L226 296 L174 296 Z" fill="#4b5563"/><ellipse cx="200" cy="258" rx="30" ry="8" fill="#374151"/><circle cx="192" cy="278" r="3" fill="#000"/><circle cx="208" cy="278" r="3" fill="#000"/><path d="M200 300 L200 400" stroke="#1f2937" stroke-width="36" stroke-linecap="round"/><path d="M200 400 L188 470 M200 400 L212 470" stroke="#1f2937" stroke-width="10" stroke-linecap="round"/>
  <path d="M200 320 L150 350" stroke="#1f2937" stroke-width="14" stroke-linecap="round"/>
  <circle cx="140" cy="358" r="20" fill="#374151"/><circle cx="140" cy="358" r="11" fill="#6b7280"/><rect x="156" y="352" width="34" height="9" rx="4" fill="#374151"/></g>
  <ellipse cx="200" cy="478" rx="34" ry="8" fill="#000" opacity="0.25"/>
  <!-- doctor-type with MISTAKE 2: chef's hat -->
  <g><circle cx="400" cy="280" r="26" fill="#fcd9b8"/><ellipse cx="400" cy="258" rx="34" ry="16" fill="#fff" stroke="#e5e7eb" stroke-width="3"/><circle cx="380" cy="244" r="12" fill="#fff" stroke="#e5e7eb" stroke-width="3"/><circle cx="420" cy="244" r="12" fill="#fff" stroke="#e5e7eb" stroke-width="3"/><circle cx="392" cy="278" r="3" fill="#000"/><circle cx="408" cy="278" r="3" fill="#000"/><path d="M400 300 L400 400" stroke="#fff" stroke-width="36" stroke-linecap="round"/><path d="M400 400 L388 470 M400 400 L412 470" stroke="#1f2937" stroke-width="10" stroke-linecap="round"/><path d="M382 330 Q400 344 418 330" stroke="#374151" stroke-width="6" fill="none"/></g>
  <ellipse cx="400" cy="478" rx="34" ry="8" fill="#000" opacity="0.25"/>
  <!-- diner-owner-type woman -->
  <g><circle cx="560" cy="300" r="24" fill="#fcd9b8"/><path d="M536 302 Q560 268 584 302 L584 318 L536 318 Z" fill="#7c2d12"/><circle cx="552" cy="298" r="3" fill="#000"/><circle cx="568" cy="298" r="3" fill="#000"/><path d="M560 318 L560 410" stroke="#ec4899" stroke-width="34" stroke-linecap="round"/><rect x="542" y="340" width="36" height="44" rx="6" fill="#fef3c7"/><path d="M560 410 L548 470 M560 410 L572 470" stroke="#1f2937" stroke-width="10" stroke-linecap="round"/></g>
  <ellipse cx="560" cy="478" rx="32" ry="8" fill="#000" opacity="0.25"/>
  <!-- child with MISTAKE 3: talisman held upside down -->
  <g><circle cx="680" cy="360" r="20" fill="#fcd9b8"/><path d="M660 362 Q680 336 700 362 L700 374 L660 374 Z" fill="#f59e0b"/><circle cx="673" cy="358" r="3" fill="#000"/><circle cx="687" cy="358" r="3" fill="#000"/><path d="M680 378 L680 440" stroke="#2563eb" stroke-width="26" stroke-linecap="round"/><path d="M680 440 L670 480 M680 440 L690 480" stroke="#1f2937" stroke-width="8" stroke-linecap="round"/>
  <g transform="translate(700 400) rotate(180) scale(0.55)"><rect x="-22" y="-26" width="44" height="52" rx="4" fill="#fef3c7" stroke="#7c2d12" stroke-width="3"/><circle cx="0" cy="0" r="14" fill="none" stroke="#7c2d12" stroke-width="3"/><line x1="0" y1="-14" x2="0" y2="14" stroke="#7c2d12" stroke-width="3"/><line x1="-8" y1="-6" x2="8" y2="-6" stroke="#7c2d12" stroke-width="2.5"/><line x1="-8" y1="6" x2="8" y2="6" stroke="#7c2d12" stroke-width="2.5"/></g></g>
  <!-- MISTAKE 4: this resident has NO shadow (others do) -->
  <g><circle cx="680" cy="300" r="0" fill="none"/></g>
  <!-- resident with MISTAKE 5: two different shoes -->
  <g><circle cx="320" cy="380" r="22" fill="#fcd9b8"/><path d="M298 382 Q320 352 342 382 L342 396 L298 396 Z" fill="#16a34a"/><circle cx="312" cy="378" r="3" fill="#000"/><circle cx="328" cy="378" r="3" fill="#000"/><path d="M320 398 L320 460" stroke="#7c3aed" stroke-width="30" stroke-linecap="round"/>
  <path d="M306 460 L322 460 L322 472 L304 472 Q298 466 306 460 Z" fill="#dc2626"/><path d="M318 460 L334 460 L334 472 L316 472 Q310 466 318 460 Z" fill="#2563eb"/></g>
  <ellipse cx="320" cy="478" rx="30" ry="8" fill="#000" opacity="0.25"/>
  <!-- dog -->
  <g><ellipse cx="110" cy="500" rx="30" ry="15" fill="#b45309"/><circle cx="138" cy="490" r="12" fill="#b45309"/><path d="M82 498 Q66 488 74 476" stroke="#92400e" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M96 512 L92 528 M124 512 L128 528" stroke="#92400e" stroke-width="6" stroke-linecap="round"/></g>
  <ellipse cx="110" cy="532" rx="28" ry="6" fill="#000" opacity="0.2"/>
  </svg>`
},
{
  id: 8, name: 'Night Street', emoji: '🌙',
  mistakes: [
    { x: 25, y: 33, r: 6, label: 'This glowing window has NO talisman!' },
    { x: 62.5, y: 77, r: 6, label: 'The creature’s reflection is a person!' },
    { x: 43.75, y: 42, r: 6, label: 'The street lamp shines UPWARD!' },
    { x: 81, y: 50, r: 6, label: 'The door handle is on the wrong side!' },
    { x: 18.75, y: 77, r: 6, label: 'The same bicycle appears twice!' },
    { x: 87.5, y: 13, r: 5, label: 'TWO moons in the night sky!' },
    { x: 37.5, y: 82, r: 6, label: 'His shadow is a creature!' }
  ],
  svg: `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Creepy nighttime street with fog">
  <rect width="800" height="600" fill="#0f172a"/>
  <rect width="800" height="360" fill="#1e293b"/>
  <circle cx="120" cy="70" r="28" fill="#e2e8f0"/><circle cx="112" cy="64" r="24" fill="#1e293b"/>
  <!-- MISTAKE 6: two moons -->
  <circle cx="700" cy="80" r="24" fill="#fde68a"/>
  <text x="700" y="125" font-size="11" text-anchor="middle" fill="#fca5a5" font-weight="bold">two moons?!</text>
  <rect y="360" width="800" height="240" fill="#334155"/>
  <!-- fog -->
  <ellipse cx="250" cy="400" rx="220" ry="34" fill="#cbd5e1" opacity="0.16"/>
  <ellipse cx="600" cy="470" rx="240" ry="36" fill="#cbd5e1" opacity="0.14"/>
  <ellipse cx="400" cy="540" rx="280" ry="30" fill="#cbd5e1" opacity="0.12"/>
  <!-- houses with glowing windows -->
  <g><rect x="60" y="180" width="150" height="180" fill="#1e293b" stroke="#0f172a" stroke-width="4"/><polygon points="52,180 135,120 218,180" fill="#0f172a"/><rect x="80" y="210" width="40" height="40" fill="#facc15"/><rect x="150" y="210" width="40" height="40" fill="#facc15"/><rect x="115" y="280" width="40" height="80" fill="#451a03"/>${tal(135, 278, 0.85)}</g>
  <!-- MISTAKE 1: glowing window with NO talisman -->
  <g><rect x="240" y="170" width="140" height="190" fill="#1e293b" stroke="#0f172a" stroke-width="4"/><polygon points="232,170 310,110 388,170" fill="#0f172a"/><rect x="260" y="200" width="40" height="40" fill="#facc15"/><rect x="320" y="200" width="40" height="40" fill="#facc15"/><rect x="290" y="280" width="40" height="80" fill="#451a03"/><text x="310" y="268" font-size="11" text-anchor="middle" fill="#fca5a5" font-weight="bold">no talisman!</text></g>
  <!-- MISTAKE 4: door with handle on the wrong side (hinge side) -->
  <g><rect x="600" y="200" width="110" height="180" rx="6" fill="#312e81" stroke="#1e1b4b" stroke-width="5"/><rect x="615" y="220" width="80" height="70" rx="4" fill="#4338ca"/><rect x="615" y="300" width="80" height="70" rx="4" fill="#4338ca"/><circle cx="618" cy="290" r="8" fill="#facc15"/></g>
  ${tal(655, 195, 0.85)}
  <!-- MISTAKE 3: street lamp shining upward -->
  <g><rect x="345" y="180" width="10" height="200" fill="#1f2937"/><ellipse cx="350" cy="172" rx="20" ry="12" fill="#facc15"/><path d="M350 160 L300 60 L400 60 Z" fill="#facc15" opacity="0.25"/><path d="M350 160 L330 100 L370 100 Z" fill="#fde68a" opacity="0.4"/><text x="350" y="50" font-size="11" text-anchor="middle" fill="#fca5a5" font-weight="bold">light goes up?!</text></g>
  <!-- creature silhouette at the edge of the light -->
  ${creature(520, 330, 1.3)}
  <!-- puddle with MISTAKE 2: creature's reflection shows a person -->
  <ellipse cx="520" cy="470" rx="90" ry="18" fill="#1e3a8a"/>
  <g opacity="0.8"><ellipse cx="520" cy="466" rx="14" ry="12" fill="#fcd9b8"/><rect x="508" y="474" width="24" height="16" rx="6" fill="#2563eb"/><text x="520" y="500" font-size="10" text-anchor="middle" fill="#fca5a5" font-weight="bold">a person?!</text></g>
  <!-- MISTAKE 5: same bicycle twice -->
  <g><circle cx="120" cy="470" r="18" fill="none" stroke="#94a3b8" stroke-width="4"/><circle cx="180" cy="470" r="18" fill="none" stroke="#94a3b8" stroke-width="4"/><path d="M120 470 L150 440 L180 470 M150 440 L150 420 M150 440 L170 420" stroke="#94a3b8" stroke-width="4" fill="none"/></g>
  <g><circle cx="120" cy="530" r="18" fill="none" stroke="#94a3b8" stroke-width="4"/><circle cx="180" cy="530" r="18" fill="none" stroke="#94a3b8" stroke-width="4"/><path d="M120 530 L150 500 L180 530 M150 500 L150 480 M150 500 L170 480" stroke="#94a3b8" stroke-width="4" fill="none"/></g>
  <!-- resident walking + MISTAKE 7: his shadow is a creature -->
  <g><circle cx="300" cy="420" r="20" fill="#fcd9b8"/><path d="M300 440 L300 500" stroke="#374151" stroke-width="30" stroke-linecap="round"/><path d="M300 500 L288 540 M300 500 L312 540" stroke="#1f2937" stroke-width="9" stroke-linecap="round"/><rect x="292" y="400" width="16" height="10" rx="4" fill="#facc15"/></g>
  <g fill="#000" opacity="0.6"><ellipse cx="360" cy="545" rx="36" ry="10"/><ellipse cx="360" cy="522" rx="12" ry="14"/><circle cx="355" cy="518" r="2.5" fill="#fef9c3"/><circle cx="365" cy="518" r="2.5" fill="#fef9c3"/></g>
  <!-- glowing windows -->
  <rect x="720" y="220" width="50" height="40" fill="#facc15"/><rect x="720" y="280" width="50" height="40" fill="#facc15"/>
  </svg>`
},
{
  id: 9, name: 'The Underground Tunnels', emoji: '🕳️',
  mistakes: [
    { x: 25, y: 42, r: 7, label: 'A staircase leading into the CEILING!' },
    { x: 56, y: 33, r: 6, label: 'A QR code among the ancient symbols!' },
    { x: 75, y: 70, r: 5, label: 'A candle burning in a puddle!' },
    { x: 18.75, y: 60, r: 6, label: 'A door floating with no frame!' },
    { x: 43.75, y: 50, r: 5, label: 'A rock floating in mid-air!' },
    { x: 68.75, y: 20, r: 6, label: 'A modern EXIT sign in the tunnels!' },
    { x: 87.5, y: 77, r: 6, label: 'The shadow points TOWARD the torch!' },
    { x: 37.5, y: 77, r: 5, label: 'A skull with THREE eye sockets!' }
  ],
  svg: `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Underground tunnels with strange symbols">
  <rect width="800" height="600" fill="#292524"/>
  <rect width="800" height="600" fill="#44403c" opacity="0.5"/>
  <!-- tunnel arches -->
  <path d="M0 600 L0 200 Q400 40 800 200 L800 600 Z" fill="#57534e"/>
  <path d="M120 600 L120 260 Q400 140 680 260 L680 600 Z" fill="#44403c"/>
  <path d="M240 600 L240 320 Q400 240 560 320 L560 600 Z" fill="#292524"/>
  <!-- ancient symbols on the walls -->
  <g stroke="#d6d3d1" stroke-width="4" fill="none" opacity="0.85"><circle cx="180" cy="200" r="20"/><line x1="180" y1="180" x2="180" y2="220"/><line x1="164" y1="200" x2="196" y2="200"/><circle cx="620" cy="200" r="20"/><path d="M606 200 L634 200 M620 186 L620 214"/><path d="M150 300 L170 280 L190 300 L170 320 Z"/><circle cx="660" cy="300" r="14"/></g>
  <!-- MISTAKE 2: a QR code among the ancient symbols -->
  <g><rect x="428" y="180" width="44" height="44" fill="#fff" stroke="#000" stroke-width="2"/><rect x="432" y="184" width="10" height="10" fill="#000"/><rect x="458" y="184" width="10" height="10" fill="#000"/><rect x="432" y="210" width="10" height="10" fill="#000"/><rect x="446" y="196" width="8" height="8" fill="#000"/><rect x="458" y="206" width="10" height="10" fill="#000"/></g>
  <text x="450" y="170" font-size="11" text-anchor="middle" fill="#fca5a5" font-weight="bold">a QR code?!</text>
  <!-- MISTAKE 1: staircase leading into the ceiling -->
  <g><rect x="140" y="230" width="120" height="14" fill="#78716c"/><rect x="150" y="200" width="100" height="14" fill="#78716c"/><rect x="160" y="170" width="80" height="14" fill="#78716c"/><rect x="170" y="140" width="60" height="14" fill="#78716c"/><rect x="180" y="110" width="40" height="14" fill="#78716c"/><text x="200" y="90" font-size="11" text-anchor="middle" fill="#fca5a5" font-weight="bold">stairs to nowhere!</text></g>
  <!-- MISTAKE 6: modern EXIT sign -->
  <g><rect x="520" y="100" width="70" height="30" rx="4" fill="#16a34a"/><text x="555" y="121" font-size="18" text-anchor="middle" font-weight="bold" fill="#fff">EXIT →</text></g>
  <!-- torches -->
  <g><rect x="90" y="300" width="10" height="50" fill="#78350f"/><ellipse cx="95" cy="290" rx="10" ry="16" fill="#f97316"/><ellipse cx="95" cy="292" rx="5" ry="9" fill="#facc15"/></g>
  <g><rect x="700" y="300" width="10" height="50" fill="#78350f"/><ellipse cx="705" cy="290" rx="10" ry="16" fill="#f97316"/><ellipse cx="705" cy="292" rx="5" ry="9" fill="#facc15"/></g>
  <!-- MISTAKE 4: floating door with no frame -->
  <g><rect x="120" y="330" width="70" height="110" rx="6" fill="#7c2d12" stroke="#451a03" stroke-width="4"/><circle cx="178" cy="388" r="6" fill="#facc15"/><path d="M130 450 Q155 460 180 450" stroke="#a78bfa" stroke-width="3" fill="none" stroke-dasharray="5 5"/></g>
  <!-- MISTAKE 5: floating rock -->
  <g><ellipse cx="350" cy="300" rx="26" ry="18" fill="#78716c"/><ellipse cx="342" cy="294" rx="8" ry="5" fill="#a8a29e"/><path d="M330 330 Q350 340 370 330" stroke="#a78bfa" stroke-width="3" fill="none" stroke-dasharray="5 5"/></g>
  <!-- MISTAKE 3: candle burning in a puddle -->
  <g><ellipse cx="600" cy="430" rx="50" ry="12" fill="#38bdf8"/><rect x="592" y="404" width="14" height="24" fill="#fef3c7"/><ellipse cx="599" cy="396" rx="6" ry="10" fill="#facc15"/></g>
  <!-- MISTAKE 8: skull with three eye sockets -->
  <g><ellipse cx="300" cy="460" rx="26" ry="22" fill="#e7e5e4"/><circle cx="288" cy="454" r="5" fill="#292524"/><circle cx="300" cy="452" r="5" fill="#292524"/><circle cx="312" cy="454" r="5" fill="#292524"/><rect x="292" y="472" width="16" height="12" rx="3" fill="#e7e5e4"/><line x1="296" y1="474" x2="296" y2="482" stroke="#292524" stroke-width="2"/><line x1="304" y1="474" x2="304" y2="482" stroke="#292524" stroke-width="2"/></g>
  <!-- MISTAKE 7: shadow pointing TOWARD the torch (light source on the right) -->
  <g fill="#000" opacity="0.55"><ellipse cx="700" cy="480" rx="60" ry="10" transform="rotate(-12 700 480)"/><ellipse cx="700" cy="456" rx="14" ry="12"/></g>
  <text x="700" y="510" font-size="11" text-anchor="middle" fill="#fca5a5" font-weight="bold">shadow → torch?</text>
  <!-- explorer figure with lantern -->
  <g><circle cx="430" cy="400" r="20" fill="#fcd9b8"/><path d="M430 420 L430 480" stroke="#2563eb" stroke-width="28" stroke-linecap="round"/><path d="M430 480 L418 530 M430 480 L442 530" stroke="#1f2937" stroke-width="9" stroke-linecap="round"/><rect x="452" y="430" width="18" height="24" rx="4" fill="#facc15" stroke="#78350f" stroke-width="3"/></g>
  <!-- floor rubble -->
  <ellipse cx="200" cy="560" rx="24" ry="10" fill="#78716c"/><ellipse cx="520" cy="560" rx="30" ry="12" fill="#78716c"/><ellipse cx="660" cy="550" rx="18" ry="8" fill="#78716c"/>
  </svg>`
},
{
  id: 10, name: 'The Master Mystery', emoji: '🌌',
  mistakes: [
    { x: 25, y: 50, r: 6, label: 'The talisman on the door is drawn WRONG!' },
    { x: 68.75, y: 25, r: 6, label: 'A creature standing on the ROOF!' },
    { x: 43.75, y: 77, r: 6, label: 'The tree’s shadow is a person!' },
    { x: 81, y: 77, r: 6, label: 'The puddle reflects a BLUE daytime sky!' },
    { x: 87.5, y: 33, r: 5, label: 'A bicycle stuck in a tree!' },
    { x: 18.75, y: 77, r: 7, label: 'The car is facing the WRONG way!' },
    { x: 50, y: 50, r: 6, label: 'This window has NO talisman!' },
    { x: 37.5, y: 63, r: 6, label: 'This resident has TWO shadows!' },
    { x: 62.5, y: 70, r: 5, label: 'A smartphone glowing in the dark!' },
    { x: 31, y: 33, r: 5, label: 'A SHOE hanging from the bottle tree!' }
  ],
  svg: `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Night panorama of the town, forest edge and Colony House">
  <rect width="800" height="600" fill="#0f172a"/>
  <rect width="800" height="340" fill="#1e293b"/>
  <circle cx="700" cy="70" r="30" fill="#e2e8f0"/><circle cx="692" cy="64" r="26" fill="#1e293b"/>
  <g fill="#fff"><circle cx="100" cy="60" r="2.5"/><circle cx="200" cy="40" r="2"/><circle cx="320" cy="80" r="2.5"/><circle cx="450" cy="50" r="2"/><circle cx="560" cy="90" r="2.5"/><circle cx="640" cy="40" r="2"/></g>
  <rect y="340" width="800" height="260" fill="#1e293b"/>
  <!-- Colony House (big, centre-left) -->
  <g><rect x="120" y="220" width="240" height="140" fill="#7c2d12" stroke="#451a03" stroke-width="4"/><polygon points="108,220 240,140 372,220" fill="#292524"/><rect x="140" y="260" width="40" height="40" fill="#facc15"/><rect x="300" y="260" width="40" height="40" fill="#facc15"/>
  <rect x="215" y="290" width="50" height="70" fill="#451a03"/>
  <!-- MISTAKE 1: talisman on the door drawn wrong (X inside circle) -->
  <g transform="translate(240 282)"><rect x="-18" y="-22" width="36" height="44" rx="4" fill="#fef3c7" stroke="#7c2d12" stroke-width="3"/><circle cx="0" cy="0" r="11" fill="none" stroke="#dc2626" stroke-width="2.5"/><line x1="-7" y1="-7" x2="7" y2="7" stroke="#dc2626" stroke-width="2.5"/><line x1="7" y1="-7" x2="-7" y2="7" stroke="#dc2626" stroke-width="2.5"/></g>
  <!-- MISTAKE 7: window with NO talisman -->
  <rect x="300" y="260" width="40" height="40" fill="#facc15"/><text x="320" y="250" font-size="10" text-anchor="middle" fill="#fca5a5" font-weight="bold">no talisman!</text></g>
  <!-- MISTAKE 2: creature on the roof -->
  ${creature(550, 130, 1.1)}
  <!-- forest edge right -->
  <g><rect x="680" y="200" width="20" height="160" fill="#1f2937"/><polygon points="690,200 640,260 740,260" fill="#14532d"/><polygon points="690,160 652,210 728,210" fill="#166534"/></g>
  <g><rect x="600" y="230" width="16" height="130" fill="#1f2937"/><polygon points="608,230 570,280 646,280" fill="#14532d"/></g>
  <!-- MISTAKE 5: bicycle in a tree -->
  <g><circle cx="690" cy="210" r="12" fill="none" stroke="#94a3b8" stroke-width="3"/><circle cx="724" cy="210" r="12" fill="none" stroke="#94a3b8" stroke-width="3"/><path d="M690 210 L708 192 L724 210 M708 192 L708 182" stroke="#94a3b8" stroke-width="3" fill="none"/></g>
  <!-- bottle tree with MISTAKE 10: a shoe hanging instead of a bottle -->
  <g><rect x="240" y="200" width="14" height="140" fill="#78350f"/><path d="M247 230 L214 196 M247 230 L280 192" stroke="#78350f" stroke-width="7" fill="none"/>
  <rect x="206" y="168" width="12" height="26" rx="3" fill="#16a34a"/><rect x="274" y="164" width="12" height="26" rx="3" fill="#2563eb"/>
  <g transform="translate(247 210)"><path d="M-8 0 L10 0 L12 10 L-6 10 Z" fill="#7c3aed"/><rect x="-8" y="-8" width="6" height="8" fill="#7c3aed"/></g></g>
  <!-- street -->
  <rect y="440" width="800" height="100" fill="#334155"/>
  <g fill="#facc15"><rect x="60" y="488" width="50" height="8" rx="4"/><rect x="220" y="488" width="50" height="8" rx="4"/><rect x="380" y="488" width="50" height="8" rx="4"/><rect x="540" y="488" width="50" height="8" rx="4"/></g>
  <text x="420" y="470" font-size="16" text-anchor="middle" fill="#fff" font-weight="bold">ONE WAY →</text>
  <!-- MISTAKE 6: car facing the wrong way -->
  <g><rect x="90" y="450" width="120" height="36" rx="12" fill="#dc2626"/><rect x="100" y="428" width="52" height="26" rx="8" fill="#dc2626"/><rect x="108" y="433" width="36" height="14" rx="5" fill="#bae6fd"/><circle cx="100" cy="454" r="5" fill="#fde68a"/><circle cx="118" cy="488" r="11" fill="#111827"/><circle cx="182" cy="488" r="11" fill="#111827"/></g>
  <!-- residents -->
  <g><circle cx="300" cy="360" r="20" fill="#fcd9b8"/><path d="M300 380 L300 440" stroke="#2563eb" stroke-width="28" stroke-linecap="round"/><path d="M300 440 L288 480 M300 440 L312 480" stroke="#1f2937" stroke-width="9" stroke-linecap="round"/></g>
  <!-- MISTAKE 8: this resident has TWO shadows -->
  <ellipse cx="280" cy="486" rx="30" ry="7" fill="#000" opacity="0.5"/><ellipse cx="330" cy="488" rx="26" ry="7" fill="#000" opacity="0.45"/>
  <g><circle cx="480" cy="380" r="18" fill="#fcd9b8"/><path d="M480 398 L480 450" stroke="#16a34a" stroke-width="26" stroke-linecap="round"/><path d="M480 450 L470 486 M480 450 L490 486" stroke="#1f2937" stroke-width="8" stroke-linecap="round"/></g>
  <ellipse cx="480" cy="490" rx="26" ry="6" fill="#000" opacity="0.5"/>
  <!-- MISTAKE 9: smartphone glowing in a resident's hand -->
  <g><rect x="500" y="404" width="16" height="28" rx="4" fill="#111827"/><rect x="503" y="408" width="10" height="18" rx="2" fill="#38bdf8"/><circle cx="508" cy="418" r="12" fill="#38bdf8" opacity="0.25"/></g>
  <!-- MISTAKE 3: tree's shadow is a person -->
  <g fill="#000" opacity="0.55"><ellipse cx="380" cy="500" rx="40" ry="9"/><ellipse cx="380" cy="478" rx="12" ry="14"/><circle cx="375" cy="474" r="2.5" fill="#fef9c3"/><circle cx="385" cy="474" r="2.5" fill="#fef9c3"/></g>
  <!-- MISTAKE 4: puddle reflecting blue daytime sky -->
  <ellipse cx="650" cy="470" rx="70" ry="14" fill="#38bdf8"/><ellipse cx="650" cy="468" rx="40" ry="7" fill="#7dd3fc"/><circle cx="630" cy="466" r="6" fill="#facc15"/>
  <!-- fog -->
  <ellipse cx="200" cy="420" rx="180" ry="26" fill="#cbd5e1" opacity="0.12"/>
  <ellipse cx="560" cy="540" rx="220" ry="24" fill="#cbd5e1" opacity="0.12"/>
  <!-- small house far left -->
  <g><rect x="20" y="300" width="80" height="60" fill="#1e293b" stroke="#0f172a" stroke-width="3"/><polygon points="14,300 60,260 106,300" fill="#0f172a"/><rect x="30" y="318" width="20" height="20" fill="#facc15"/>${tal(60, 300, 0.6)}</g>
  </svg>`
}
];

if (typeof module !== 'undefined') module.exports = { LEVELS };
