/* ============================================================
   Card artwork: original SVG illustrations of each project's
   interface. They are drawings, not screenshots. To use a real
   screenshot later, set  img: "images/your-file.png"  on a project
   in script.js and it will replace the drawing automatically.
   ============================================================ */
const ART = {
  "agent-kb": (c) => `
<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a knowledge graph linking documents to a cited answer, with a no-data reply">
  <rect width="320" height="180" fill="#0f1220"/>
  <circle cx="160" cy="90" r="110" fill="${c}" opacity=".14"/>
  <circle cx="290" cy="170" r="70" fill="#19d3c5" opacity=".14"/>
  <g stroke="#fff" stroke-opacity=".28" stroke-width="1.4">
    <path d="M160 82 L70 42"/><path d="M160 82 L70 92"/><path d="M160 82 L90 142"/><path d="M160 82 L250 42"/><path d="M160 82 L252 98"/>
    <path d="M70 42 L70 92"/><path d="M252 98 L250 42"/><path d="M90 142 L70 92"/>
  </g>
  <g fill="#161a2c" stroke="#fff" stroke-opacity=".35">
    <rect x="52" y="28" width="36" height="28" rx="5"/><rect x="52" y="78" width="36" height="28" rx="5"/><rect x="72" y="128" width="36" height="28" rx="5"/>
    <rect x="232" y="28" width="36" height="28" rx="5"/><rect x="234" y="84" width="36" height="28" rx="5"/>
  </g>
  <g fill="#fff" opacity=".45"><rect x="58" y="36" width="24" height="3" rx="1.5"/><rect x="58" y="43" width="18" height="3" rx="1.5"/>
  <rect x="58" y="86" width="24" height="3" rx="1.5"/><rect x="58" y="93" width="16" height="3" rx="1.5"/>
  <rect x="78" y="136" width="24" height="3" rx="1.5"/><rect x="78" y="143" width="18" height="3" rx="1.5"/>
  <rect x="238" y="36" width="24" height="3" rx="1.5"/><rect x="238" y="43" width="14" height="3" rx="1.5"/>
  <rect x="240" y="92" width="24" height="3" rx="1.5"/><rect x="240" y="99" width="18" height="3" rx="1.5"/></g>
  <circle cx="160" cy="82" r="22" fill="${c}"/>
  <circle cx="160" cy="82" r="30" fill="none" stroke="${c}" stroke-opacity=".4"/>
  <text x="160" y="86" font-size="11" font-weight="700" text-anchor="middle" fill="#07080f" font-family="sans-serif">Q</text>
  <rect x="120" y="140" width="96" height="18" rx="9" fill="#19d3c5" fill-opacity=".16" stroke="#19d3c5" stroke-opacity=".6"/>
  <text x="168" y="152.5" font-size="8.5" text-anchor="middle" fill="#19d3c5" font-family="monospace">cited: doc, page</text>
  <rect x="224" y="142" width="80" height="16" rx="8" fill="#ffb547" fill-opacity=".14" stroke="#ffb547" stroke-opacity=".55"/>
  <text x="264" y="153.5" font-size="7.5" text-anchor="middle" fill="#ffb547" font-family="monospace">No data available</text>
</svg>`,

  "campus-faq": (c) => `
<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a chat window answering a question with a source">
  <rect width="320" height="180" fill="#0f1220"/>
  <circle cx="270" cy="20" r="90" fill="${c}" opacity=".25"/>
  <circle cx="30" cy="170" r="70" fill="#19d3c5" opacity=".12"/>
  <rect x="28" y="14" width="264" height="152" rx="14" fill="#161a2c" stroke="#fff" stroke-opacity=".12"/>
  <circle cx="44" cy="28" r="3" fill="#ff6b6b"/><circle cx="55" cy="28" r="3" fill="#ffb547"/><circle cx="66" cy="28" r="3" fill="#3ddc97"/>
  <rect x="150" y="42" width="128" height="22" rx="11" fill="${c}"/>
  <rect x="164" y="50" width="86" height="6" rx="3" fill="#fff" opacity=".85"/>
  <rect x="42" y="72" width="176" height="46" rx="12" fill="#fff" opacity=".08"/>
  <rect x="54" y="82" width="146" height="5" rx="2.5" fill="#fff" opacity=".55"/>
  <rect x="54" y="93" width="118" height="5" rx="2.5" fill="#fff" opacity=".4"/>
  <rect x="54" y="104" width="132" height="5" rx="2.5" fill="#fff" opacity=".3"/>
  <rect x="42" y="126" width="112" height="20" rx="10" fill="#19d3c5" fill-opacity=".16" stroke="#19d3c5" stroke-opacity=".6"/>
  <text x="98" y="139.5" font-size="8.5" text-anchor="middle" fill="#19d3c5" font-family="monospace">source: doc, page</text>
  <rect x="164" y="126" width="84" height="20" rx="10" fill="#ffb547" fill-opacity=".14" stroke="#ffb547" stroke-opacity=".55"/>
  <text x="206" y="139.5" font-size="8.5" text-anchor="middle" fill="#ffb547" font-family="monospace">I don't know.</text>
</svg>`,

  "review-summariser": (c) => `
<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a review dashboard with rating bars, sentiment chart and an approve button">
  <rect width="320" height="180" fill="#0f1220"/>
  <circle cx="40" cy="10" r="90" fill="${c}" opacity=".22"/>
  <circle cx="300" cy="175" r="80" fill="#7c5cff" opacity=".16"/>
  <rect x="22" y="14" width="276" height="152" rx="14" fill="#161a2c" stroke="#fff" stroke-opacity=".12"/>
  <g font-family="monospace" font-size="8" fill="#fff" fill-opacity=".6">
    <text x="36" y="38">5</text><text x="36" y="52">4</text><text x="36" y="66">3</text><text x="36" y="80">2</text><text x="36" y="94">1</text>
  </g>
  <rect x="48" y="31" width="104" height="8" rx="4" fill="${c}"/>
  <rect x="48" y="45" width="72" height="8" rx="4" fill="${c}" opacity=".8"/>
  <rect x="48" y="59" width="36" height="8" rx="4" fill="${c}" opacity=".6"/>
  <rect x="48" y="73" width="20" height="8" rx="4" fill="${c}" opacity=".45"/>
  <rect x="48" y="87" width="12" height="8" rx="4" fill="${c}" opacity=".35"/>
  <g fill="none" stroke-width="11" transform="rotate(-90 242 62)">
    <circle cx="242" cy="62" r="25" stroke="#fff" stroke-opacity=".08"/>
    <circle cx="242" cy="62" r="25" stroke="#3ddc97" stroke-dasharray="104 157"/>
    <circle cx="242" cy="62" r="25" stroke="#ffb547" stroke-dasharray="27 157" stroke-dashoffset="-104"/>
    <circle cx="242" cy="62" r="25" stroke="#ff6b6b" stroke-dasharray="22 157" stroke-dashoffset="-131"/>
  </g>
  <rect x="36" y="104" width="46" height="13" rx="6.5" fill="#fff" fill-opacity=".1"/>
  <rect x="88" y="104" width="58" height="13" rx="6.5" fill="#fff" fill-opacity=".1"/>
  <rect x="152" y="104" width="40" height="13" rx="6.5" fill="#fff" fill-opacity=".1"/>
  <rect x="36" y="124" width="178" height="30" rx="10" fill="#fff" fill-opacity=".07"/>
  <rect x="46" y="133" width="140" height="4.5" rx="2.2" fill="#fff" opacity=".5"/>
  <rect x="46" y="142" width="102" height="4.5" rx="2.2" fill="#fff" opacity=".35"/>
  <rect x="222" y="124" width="64" height="30" rx="15" fill="${c}"/>
  <text x="254" y="143" font-size="10" font-weight="700" text-anchor="middle" fill="#07080f" font-family="sans-serif">Approve</text>
</svg>`,

  "research-brief": (c) => `
<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a one-page brief with numbered citations and a source list">
  <rect width="320" height="180" fill="#0f1220"/>
  <circle cx="280" cy="170" r="90" fill="${c}" opacity=".22"/>
  <circle cx="20" cy="20" r="70" fill="#19d3c5" opacity=".12"/>
  <rect x="26" y="12" width="184" height="156" rx="12" fill="#161a2c" stroke="#fff" stroke-opacity=".12"/>
  <rect x="40" y="26" width="96" height="9" rx="4.5" fill="${c}"/>
  <rect x="40" y="44" width="150" height="4.5" rx="2.2" fill="#fff" opacity=".5"/>
  <rect x="40" y="54" width="120" height="4.5" rx="2.2" fill="#fff" opacity=".4"/>
  <rect x="164" y="50" width="20" height="12" rx="6" fill="${c}" fill-opacity=".3" stroke="${c}"/>
  <text x="174" y="59" font-size="8" text-anchor="middle" fill="#fff" font-family="monospace">1</text>
  <rect x="40" y="70" width="140" height="4.5" rx="2.2" fill="#fff" opacity=".45"/>
  <rect x="40" y="80" width="150" height="4.5" rx="2.2" fill="#fff" opacity=".35"/>
  <rect x="156" y="76" width="20" height="12" rx="6" fill="${c}" fill-opacity=".3" stroke="${c}"/>
  <text x="166" y="85" font-size="8" text-anchor="middle" fill="#fff" font-family="monospace">2</text>
  <rect x="40" y="98" width="62" height="40" rx="6" fill="#fff" fill-opacity=".07"/>
  <rect x="48" y="122" width="10" height="10" rx="2" fill="#19d3c5"/><rect x="62" y="114" width="10" height="18" rx="2" fill="#19d3c5" opacity=".8"/><rect x="76" y="106" width="10" height="26" rx="2" fill="#19d3c5" opacity=".6"/>
  <rect x="112" y="102" width="78" height="4.5" rx="2.2" fill="#fff" opacity=".4"/>
  <rect x="112" y="112" width="64" height="4.5" rx="2.2" fill="#fff" opacity=".3"/>
  <rect x="112" y="122" width="72" height="4.5" rx="2.2" fill="#fff" opacity=".3"/>
  <rect x="40" y="148" width="40" height="5" rx="2.5" fill="#fff" opacity=".25"/>
  <rect x="222" y="26" width="76" height="128" rx="12" fill="#161a2c" stroke="#fff" stroke-opacity=".12"/>
  <text x="234" y="42" font-size="8" fill="#19d3c5" font-family="monospace">SOURCES</text>
  <g font-family="monospace" font-size="8" fill="#fff">
    <rect x="232" y="52" width="12" height="12" rx="6" fill="${c}"/><text x="238" y="61" text-anchor="middle" fill="#07080f" font-weight="700">1</text>
    <rect x="232" y="82" width="12" height="12" rx="6" fill="${c}"/><text x="238" y="91" text-anchor="middle" fill="#07080f" font-weight="700">2</text>
    <rect x="232" y="112" width="12" height="12" rx="6" fill="${c}" opacity=".5"/><text x="238" y="121" text-anchor="middle" fill="#07080f" font-weight="700">3</text>
  </g>
  <g fill="#fff"><rect x="250" y="54" width="38" height="4" rx="2" opacity=".5"/><rect x="250" y="61" width="26" height="4" rx="2" opacity=".3"/>
  <rect x="250" y="84" width="38" height="4" rx="2" opacity=".5"/><rect x="250" y="91" width="30" height="4" rx="2" opacity=".3"/>
  <rect x="250" y="114" width="34" height="4" rx="2" opacity=".5"/><rect x="250" y="121" width="22" height="4" rx="2" opacity=".3"/></g>
</svg>`,

  "smartflow": (c) => `
<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a spreadsheet with flagged rows feeding a status note">
  <rect width="320" height="180" fill="#0f1220"/>
  <circle cx="30" cy="170" r="90" fill="${c}" opacity=".2"/>
  <circle cx="290" cy="10" r="70" fill="#19d3c5" opacity=".14"/>
  <rect x="18" y="16" width="196" height="148" rx="12" fill="#161a2c" stroke="#fff" stroke-opacity=".12"/>
  <rect x="18" y="16" width="196" height="22" rx="12" fill="#fff" fill-opacity=".08"/>
  <g fill="#fff" opacity=".55"><rect x="30" y="24" width="30" height="5" rx="2.5"/><rect x="84" y="24" width="30" height="5" rx="2.5"/><rect x="138" y="24" width="30" height="5" rx="2.5"/><rect x="182" y="24" width="20" height="5" rx="2.5"/></g>
  <g fill="#fff" opacity=".25">
    <rect x="30" y="49" width="40" height="4" rx="2"/><rect x="84" y="49" width="34" height="4" rx="2"/><rect x="138" y="49" width="28" height="4" rx="2"/>
    <rect x="30" y="69" width="36" height="4" rx="2"/><rect x="84" y="69" width="40" height="4" rx="2"/><rect x="138" y="69" width="24" height="4" rx="2"/>
    <rect x="30" y="109" width="42" height="4" rx="2"/><rect x="84" y="109" width="30" height="4" rx="2"/><rect x="138" y="109" width="32" height="4" rx="2"/>
    <rect x="30" y="149" width="34" height="4" rx="2"/><rect x="84" y="149" width="38" height="4" rx="2"/><rect x="138" y="149" width="26" height="4" rx="2"/>
  </g>
  <rect x="24" y="82" width="184" height="18" rx="6" fill="#ffb547" fill-opacity=".16" stroke="#ffb547" stroke-opacity=".6"/>
  <g fill="#ffb547"><rect x="30" y="89" width="38" height="4" rx="2"/><rect x="84" y="89" width="36" height="4" rx="2"/><rect x="138" y="89" width="30" height="4" rx="2"/></g>
  <text x="195" y="94.5" font-size="11" fill="#ffb547" text-anchor="middle" font-family="sans-serif" font-weight="700">!</text>
  <rect x="24" y="122" width="184" height="18" rx="6" fill="#ffb547" fill-opacity=".16" stroke="#ffb547" stroke-opacity=".6"/>
  <g fill="#ffb547"><rect x="30" y="129" width="32" height="4" rx="2"/><rect x="84" y="129" width="40" height="4" rx="2"/><rect x="138" y="129" width="22" height="4" rx="2"/></g>
  <text x="195" y="134.5" font-size="11" fill="#ffb547" text-anchor="middle" font-family="sans-serif" font-weight="700">!</text>
  <path d="M220 90 H238" stroke="${c}" stroke-width="3" stroke-linecap="round"/><path d="M233 84 L240 90 L233 96" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="244" y="40" width="62" height="100" rx="12" fill="#161a2c" stroke="#fff" stroke-opacity=".12"/>
  <circle cx="275" cy="62" r="11" fill="#3ddc97"/><path d="M269 62 L273.5 66.5 L281 58" fill="none" stroke="#06251a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="#fff"><rect x="254" y="82" width="42" height="4" rx="2" opacity=".55"/><rect x="254" y="92" width="34" height="4" rx="2" opacity=".4"/><rect x="254" y="102" width="40" height="4" rx="2" opacity=".4"/><rect x="254" y="112" width="26" height="4" rx="2" opacity=".3"/></g>
</svg>`,
};
