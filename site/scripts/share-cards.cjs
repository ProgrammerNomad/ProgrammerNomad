// Render typography from source so the public fallback URLs work without JavaScript.
const sharp = require("sharp");
const cards = {
  home: [
    "NOMAD PROGRAMMER",
    "Code on the road.",
    "Software, field notes and open source",
  ],
  "nomad-remote-work": [
    "FIELD GUIDE   /   01",
    "Coding while traveling",
    "A field kit for remote developers",
  ],
  "developer-internet-backup": [
    "FIELD GUIDE   /   02",
    "When Wi-Fi fails",
    "A backup connection plan for remote work",
  ],
  "offline-coding-travel": [
    "FIELD GUIDE   /   03",
    "Code without internet",
    "Prepare a repository for offline travel",
  ],
};
async function render() {
  for (const [file, [label, title, subtitle]] of Object.entries(cards)) {
    const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#0b100f"/>
<g fill="none" stroke="#345243" stroke-width="2">${Array.from({ length: 14 }, (_, i) => '<circle cx="1100" cy="60" r="' + (36 + i * 18) + '"/>').join("")}</g>
<path d="M0 550H530L710 470 775 505 944 332 1010 432 1070 401 1200 521" stroke="#bcff45" fill="none" stroke-width="5"/><circle cx="944" cy="332" r="11" fill="#bcff45"/>
<g font-family="Arial,sans-serif"><text x="66" y="106" fill="#bcff45" font-size="28" letter-spacing="5">${label}</text>
<text x="60" y="284" fill="#fff9ee" font-weight="bold" font-size="86" letter-spacing="-3">${title}</text>
<text x="66" y="365" font-size="38" fill="#c0cfc8">${subtitle}</text>
<text x="66" y="510" font-size="24" fill="#fff9ee">nomadprogrammer.in</text></g></svg>`;
    await sharp(Buffer.from(svg))
      .png()
      .toFile("public/og/" + file + ".png");
  }
}
render();
