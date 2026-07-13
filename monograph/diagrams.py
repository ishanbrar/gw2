"""SVG diagrams and data tables for the monograph."""

TIMELINE_SVG = """
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 200" class="diagram">
  <defs>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#b38f43;stop-opacity:0.3"/>
      <stop offset="100%" style="stop-color:#b38f43;stop-opacity:0.8"/>
    </linearGradient>
  </defs>
  <rect x="20" y="80" width="680" height="6" fill="url(#goldGrad)" rx="3"/>
  <text x="30" y="70" font-size="11" fill="#1a2a3a" font-weight="bold">1469</text>
  <text x="30" y="120" font-size="9" fill="#2b261f">Nanak</text>
  <circle cx="30" cy="83" r="8" fill="#b38f43"/>
  <circle cx="95" cy="83" r="6" fill="#1a2a3a"/>
  <text x="88" y="70" font-size="10" fill="#1a2a3a">1539</text>
  <text x="82" y="120" font-size="9" fill="#2b261f">Angad</text>
  <circle cx="145" cy="83" r="6" fill="#1a2a3a"/>
  <text x="138" y="70" font-size="10" fill="#1a2a3a">1552</text>
  <text x="130" y="120" font-size="9" fill="#2b261f">Amar Das</text>
  <circle cx="185" cy="83" r="6" fill="#1a2a3a"/>
  <text x="178" y="70" font-size="10" fill="#1a2a3a">1574</text>
  <text x="168" y="120" font-size="9" fill="#2b261f">Ram Das</text>
  <circle cx="235" cy="83" r="7" fill="#b38f43"/>
  <text x="225" y="70" font-size="10" fill="#1a2a3a">1581–1606</text>
  <text x="215" y="120" font-size="9" fill="#2b261f">Arjan / Adi Granth</text>
  <circle cx="310" cy="83" r="7" fill="#b38f43"/>
  <text x="300" y="70" font-size="10" fill="#1a2a3a">1606–1644</text>
  <text x="295" y="120" font-size="9" fill="#2b261f">Hargobind / Miri-Piri</text>
  <circle cx="385" cy="83" r="5" fill="#1a2a3a"/>
  <text x="375" y="70" font-size="10" fill="#1a2a3a">1644–1675</text>
  <text x="368" y="120" font-size="9" fill="#2b261f">Har Rai / Har Krishan</text>
  <circle cx="455" cy="83" r="7" fill="#b38f43"/>
  <text x="445" y="70" font-size="10" fill="#1a2a3a">1675</text>
  <text x="430" y="120" font-size="9" fill="#2b261f">Tegh Bahadur Martyrdom</text>
  <circle cx="530" cy="83" r="8" fill="#b38f43"/>
  <text x="515" y="70" font-size="10" fill="#1a2a3a">1675–1708</text>
  <text x="505" y="120" font-size="9" fill="#2b261f">Gobind Singh / Khalsa</text>
  <circle cx="620" cy="83" r="8" fill="#1a2a3a"/>
  <text x="605" y="70" font-size="10" fill="#1a2a3a">1708</text>
  <text x="590" y="120" font-size="9" fill="#2b261f">Guru Granth Eternal</text>
  <text x="250" y="165" font-size="12" fill="#1a2a3a" font-weight="bold">Figure 1: Guruship Chronology (1469–1708)</text>
</svg>
"""

HARMANDIR_SVG = """
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 320" class="diagram">
  <rect x="0" y="0" width="500" height="320" fill="#fdfbf7"/>
  <ellipse cx="250" cy="220" rx="200" ry="60" fill="#c5dce8" stroke="#1a2a3a" stroke-width="1.5"/>
  <text x="250" y="250" text-anchor="middle" font-size="10" fill="#1a2a3a">Amrit Sarovar</text>
  <rect x="175" y="130" width="150" height="70" fill="#f5e6c8" stroke="#b38f43" stroke-width="2"/>
  <polygon points="175,130 250,90 325,130" fill="#b38f43" opacity="0.7"/>
  <rect x="195" y="155" width="25" height="35" fill="#1a2a3a" opacity="0.6"/>
  <rect x="237" y="155" width="25" height="35" fill="#1a2a3a" opacity="0.6"/>
  <rect x="280" y="155" width="25" height="35" fill="#1a2a3a" opacity="0.6"/>
  <text x="250" y="125" text-anchor="middle" font-size="11" fill="#1a2a3a" font-weight="bold">Harmandir Sahib</text>
  <line x1="120" y1="165" x2="175" y2="165" stroke="#b38f43" stroke-width="2" marker-end="url(#arrow)"/>
  <line x1="325" y1="165" x2="380" y2="165" stroke="#b38f43" stroke-width="2"/>
  <line x1="250" y1="130" x2="250" y2="80" stroke="#b38f43" stroke-width="2"/>
  <line x1="250" y1="200" x2="250" y2="160" stroke="#b38f43" stroke-width="2"/>
  <text x="85" y="160" font-size="9" fill="#2b261f">West Door</text>
  <text x="385" y="160" font-size="9" fill="#2b261f">East Door</text>
  <text x="255" y="75" font-size="9" fill="#2b261f">North</text>
  <text x="255" y="215" font-size="9" fill="#2b261f">South</text>
  <rect x="380" y="50" width="100" height="50" fill="#d4c4a8" stroke="#1a2a3a"/>
  <text x="430" y="80" text-anchor="middle" font-size="9" fill="#1a2a3a">Akal Takht</text>
  <text x="250" y="300" text-anchor="middle" font-size="12" fill="#1a2a3a" font-weight="bold">Figure 2: Harmandir Sahib and Akal Takht Plan</text>
</svg>
"""

MIRI_PIRI_SVG = """
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" class="diagram">
  <circle cx="240" cy="120" r="70" fill="none" stroke="#b38f43" stroke-width="2"/>
  <text x="240" y="115" text-anchor="middle" font-size="14" fill="#1a2a3a" font-weight="bold">GURU</text>
  <text x="240" y="135" text-anchor="middle" font-size="11" fill="#2b261f">Hargobind Model</text>
  <line x1="170" y1="120" x2="80" y2="120" stroke="#1a2a3a" stroke-width="2"/>
  <line x1="310" y1="120" x2="400" y2="120" stroke="#1a2a3a" stroke-width="2"/>
  <rect x="20" y="90" width="60" height="60" rx="5" fill="#e8e0d0" stroke="#1a2a3a"/>
  <text x="50" y="115" text-anchor="middle" font-size="10" fill="#1a2a3a">PIRI</text>
  <text x="50" y="132" text-anchor="middle" font-size="8" fill="#2b261f">Spiritual</text>
  <rect x="400" y="90" width="60" height="60" rx="5" fill="#e8e0d0" stroke="#1a2a3a"/>
  <text x="430" y="115" text-anchor="middle" font-size="10" fill="#1a2a3a">MIRI</text>
  <text x="430" y="132" text-anchor="middle" font-size="8" fill="#2b261f">Temporal</text>
  <text x="240" y="220" text-anchor="middle" font-size="10" fill="#2b261f">Naam Simran + Dharam Yudh</text>
  <text x="240" y="245" text-anchor="middle" font-size="12" fill="#1a2a3a" font-weight="bold">Figure 3: Miri-Piri Concept Map</text>
</svg>
"""

KHalsa_SVG = """
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 280" class="diagram">
  <polygon points="260,30 380,100 380,200 260,250 140,200 140,100" fill="none" stroke="#b38f43" stroke-width="2"/>
  <text x="260" y="145" text-anchor="middle" font-size="13" fill="#1a2a3a" font-weight="bold">KHALSA</text>
  <text x="260" y="165" text-anchor="middle" font-size="9" fill="#2b261f">Vaisakhi 1699</text>
  <text x="260" y="55" text-anchor="middle" font-size="9" fill="#2b261f">Kesh</text>
  <text x="400" y="150" text-anchor="middle" font-size="9" fill="#2b261f">Kirpan</text>
  <text x="260" y="235" text-anchor="middle" font-size="9" fill="#2b261f">Kachera</text>
  <text x="120" y="150" text-anchor="middle" font-size="9" fill="#2b261f">Kara</text>
  <text x="200" y="85" text-anchor="middle" font-size="9" fill="#2b261f">Kangha</text>
  <text x="260" y="270" text-anchor="middle" font-size="12" fill="#1a2a3a" font-weight="bold">Figure 4: Five K's and Khalsa Identity</text>
</svg>
"""

COMPARATIVE_SVG = """
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 220" class="diagram">
  <rect x="250" y="80" width="100" height="60" rx="8" fill="#b38f43" opacity="0.4" stroke="#1a2a3a"/>
  <text x="300" y="115" text-anchor="middle" font-size="12" fill="#1a2a3a" font-weight="bold">GURMAT</text>
  <rect x="30" y="30" width="90" height="40" rx="4" fill="#e8e0d0" stroke="#1a2a3a"/>
  <text x="75" y="55" text-anchor="middle" font-size="9" fill="#2b261f">Hinduism</text>
  <rect x="30" y="150" width="90" height="40" rx="4" fill="#e8e0d0" stroke="#1a2a3a"/>
  <text x="75" y="175" text-anchor="middle" font-size="9" fill="#2b261f">Buddhism</text>
  <rect x="480" y="30" width="90" height="40" rx="4" fill="#e8e0d0" stroke="#1a2a3a"/>
  <text x="525" y="55" text-anchor="middle" font-size="9" fill="#2b261f">Islam</text>
  <rect x="480" y="150" width="90" height="40" rx="4" fill="#e8e0d0" stroke="#1a2a3a"/>
  <text x="525" y="175" text-anchor="middle" font-size="9" fill="#2b261f">Judaism</text>
  <line x1="120" y1="50" x2="250" y2="100" stroke="#b38f43" stroke-width="1" stroke-dasharray="4"/>
  <line x1="120" y1="170" x2="250" y2="120" stroke="#b38f43" stroke-width="1" stroke-dasharray="4"/>
  <line x1="480" y1="50" x2="350" y2="100" stroke="#b38f43" stroke-width="1" stroke-dasharray="4"/>
  <line x1="480" y1="170" x2="350" y2="120" stroke="#b38f43" stroke-width="1" stroke-dasharray="4"/>
  <text x="300" y="205" text-anchor="middle" font-size="12" fill="#1a2a3a" font-weight="bold">Figure 5: Comparative Theological Positioning</text>
</svg>
"""

GURU_TABLE = """
<table class="data-table">
  <caption>Table 1: Ten Gurus — Chronology and Principal Contributions</caption>
  <thead>
    <tr><th>Guru</th><th>Birth–Death</th><th>Guruship</th><th>Principal Legacy</th></tr>
  </thead>
  <tbody>
    <tr><td>Nanak Dev Ji</td><td>1469–1539</td><td>1469–1539</td><td>Foundational revelation; udasis; Kartarpur</td></tr>
    <tr><td>Angad Dev Ji</td><td>1504–1552</td><td>1539–1552</td><td>Gurmukhi script; Mall Akhara</td></tr>
    <tr><td>Amar Das Ji</td><td>1479–1574</td><td>1552–1574</td><td>Manji system; Goindwal Baoli; social reform</td></tr>
    <tr><td>Ram Das Ji</td><td>1534–1581</td><td>1574–1581</td><td>Amritsar; Guru Ka Bazaar; Lavan</td></tr>
    <tr><td>Arjan Dev Ji</td><td>1563–1606</td><td>1581–1606</td><td>Adi Granth 1604; Harmandir; martyrdom</td></tr>
    <tr><td>Hargobind Ji</td><td>1595–1644</td><td>1606–1644</td><td>Miri-Piri; Akal Takht; Bandi Chhor</td></tr>
    <tr><td>Har Rai Ji</td><td>1630–1661</td><td>1644–1661</td><td>Botanical medicine; Ram Rai excommunication</td></tr>
    <tr><td>Har Krishan Ji</td><td>1656–1664</td><td>1661–1664</td><td>Delhi smallpox seva; Baba Bakale</td></tr>
    <tr><td>Tegh Bahadur Ji</td><td>1621–1675</td><td>1664–1675</td><td>Kashmir intervention; Chandni Chowk martyrdom</td></tr>
    <tr><td>Gobind Singh Ji</td><td>1666–1708</td><td>1675–1708</td><td>Khalsa 1699; Zafarnama; Guru Granth succession</td></tr>
  </tbody>
</table>
"""

SCRIPTURE_TABLE = """
<table class="data-table">
  <caption>Table 2: Adi Granth Scriptural Contributor Matrix (Selected)</caption>
  <thead>
    <tr><th>Contributor</th><th>Tradition</th><th>Hymns (approx.)</th><th>Thematic Emphasis</th></tr>
  </thead>
  <tbody>
    <tr><td>Guru Nanak</td><td>Sikh Guru</td><td>974</td><td>Ik Onkar; Naam; social critique</td></tr>
    <tr><td>Guru Angad</td><td>Sikh Guru</td><td>62</td><td>Discipline; Gurmukhi pedagogy</td></tr>
    <tr><td>Guru Amar Das</td><td>Sikh Guru</td><td>869</td><td>Equality; anand</td></tr>
    <tr><td>Guru Ram Das</td><td>Sikh Guru</td><td>638</td><td>Lavan; urban devotion</td></tr>
    <tr><td>Guru Arjan</td><td>Sikh Guru</td><td>2,218</td><td>Compilation; martyrdom piety</td></tr>
    <tr><td>Guru Tegh Bahadur</td><td>Sikh Guru</td><td>116</td><td>Vairag; sacrifice</td></tr>
    <tr><td>Kabir</td><td>Bhakti Sant</td><td>292</td><td>Anti-ritual; monotheism</td></tr>
    <tr><td>Sheikh Farid</td><td>Sufi</td><td>134</td><td>Divine love; mortality</td></tr>
    <tr><td>Ravidas</td><td>Bhakti Sant</td><td>41</td><td>Anti-caste</td></tr>
  </tbody>
</table>
"""

SECT_TABLE = """
<table class="data-table">
  <caption>Table 3: Sectarian Spectrum — Historical Functions</caption>
  <thead>
    <tr><th>Order</th><th>Origin</th><th>Distinctive Markers</th><th>Historical Role</th></tr>
  </thead>
  <tbody>
    <tr><td>Udasis</td><td>Sri Chand (16th c.)</td><td>Ascetic; gerua robes</td><td>Shrine custodianship in 18th c.</td></tr>
    <tr><td>Nirmalas</td><td>Gobind Singh era</td><td>White scholastic garb</td><td>Teekas; Sanskrit hermeneutics</td></tr>
    <tr><td>Nihangs</td><td>18th c. Khalsa</td><td>Blue; arms; dumala</td><td>Military culture preservation</td></tr>
    <tr><td>Namdharis</td><td>19th c. Punjab</td><td>Living Guru line</td><td>Reform; early resistance</td></tr>
    <tr><td>Nirankaris</td><td>19th c. Punjab</td><td>Formless worship focus</td><td>Anti-Brahmanical purification</td></tr>
  </tbody>
</table>
"""

COLONIAL_TABLE = """
<table class="data-table">
  <caption>Table 4: Colonial to Post-Colonial Institutional Timeline</caption>
  <thead>
    <tr><th>Year</th><th>Event</th><th>Structural Impact</th></tr>
  </thead>
  <tbody>
    <tr><td>1849</td><td>Annexation of Punjab</td><td>British military recruitment categories</td></tr>
    <tr><td>1873</td><td>Singh Sabha founded</td><td>Print reform; theological standardization</td></tr>
    <tr><td>1921</td><td>Keys Morcha</td><td>Akali nonviolent agitation</td></tr>
    <tr><td>1925</td><td>Sikh Gurdwaras Act</td><td>SGPC legal establishment</td></tr>
    <tr><td>1947</td><td>Partition</td><td>Demographic rupture; shrine geography split</td></tr>
    <tr><td>1984</td><td>Operation Blue Star</td><td>Trauma memory; global diaspora politics</td></tr>
  </tbody>
</table>
"""
