// Aero Instruments (DULUX™) - Interactive Engineering & Catalog Script

const PRODUCTS = [
  {
    id: 'commercial',
    page: 'Brochure P.02',
    category: 'industrial',
    type: 'dial-black',
    name: 'Commercial Pressure Gauge',
    accuracy: 'Class 2.5 (2.5%)',
    dials: '40, 50, 63, 95, 150, 250 mm',
    protection: 'IP54',
    summary: 'Rugged black-finished steel or optional SS case with dual scale (PSI & kg/cm²) and 130% overload protection.',
    specs: {
      'Dial Size (mm)': '40, 50, 63, 95, 150, 250',
      'Construction': 'Open front with push-in ring',
      'Process Connection': '1/8" NPT/BSP, 1/4" NPT/BSP (M) — Lower, Back',
      'Wetted Material': 'Brass / Phosphor Bronze (optional SS 316)',
      'Case & Window': 'Black finished steel (optional SS) / Instrument glass',
      'Permissible Temp': 'Ambient: -25…60°C | Medium: Max. 65°C',
      'Mounting': 'Standard stem, optional panel, bracket, surface'
    }
  },
  {
    id: 'economical',
    page: 'Brochure P.03',
    category: 'industrial',
    type: 'dial-ss',
    name: 'Economical Pressure Gauge',
    accuracy: 'Class 1.6 (1.6% F.S.)',
    dials: '40, 50, 63, 100, 150 mm',
    protection: 'IP65',
    summary: 'Open front cylindrical SS304/316L crimp bezel gauge available in dry or glycerine-filled configurations.',
    specs: {
      'Dial Size (mm)': '40, 50, 63, 100, 150',
      'Construction': 'Open front cylindrical case with crimp type bezel ring',
      'Process Connection': '1/8", 1/4", 3/8", 1/2" BSP/NPT (M), M20x1.5(M)',
      'Wetted Material': 'SS 304, 316, optional 316L',
      'Filling Liquids': 'Dry or Glycerine, Silicone, Halocarbon',
      'Permissible Temp': 'Ambient: -25…60°C | Medium: Max. 100°C',
      'Mounting': 'Standard stem, optional panel, bracket, surface'
    }
  },
  {
    id: 'industrial',
    page: 'Brochure P.04',
    category: 'industrial',
    type: 'dial-ss',
    image: 'images/industries/industry gauge.png',
    name: 'Industrial Pressure Gauge',
    accuracy: 'Class 1.0 (1% F.S.)',
    dials: '100, 150, 250 mm',
    protection: 'IP65 / IP66 / IP67',
    summary: 'Heavy-duty socket-and-case welded construction with snap-action bayonet ring, blow-out disc, and optional zero adjust.',
    specs: {
      'Dial Size (mm)': '100, 150, 250',
      'Construction': 'Socket & case welded, snap action bayonet ring with blow-out disc',
      'Process Connection': '1/8", 1/4", 3/8", 1/2" BSP/NPT (M), M20x1.5(M)',
      'Wetted Material': 'SS 316, optional 316L | Toughened / Safety glass',
      'Filling & Options': 'Dry or Glycerine filled | Optional contacts & external zero adjust',
      'Permissible Temp': 'Max. 200°C (dry), Max. 100°C (liquid filled)',
      'Mounting': 'Standard stem, optional panel, bracket, surface'
    }
  },
  {
    id: 'master',
    page: 'Brochure P.05',
    category: 'industrial',
    type: 'dial-master',
    image: 'images/industries/SS Test & Master Gauge.png',
    name: 'SS Test & Master Gauge',
    accuracy: 'Class 0.25 (0.25% F.S.)',
    dials: '150, 250 mm',
    protection: 'IP65',
    summary: 'High-precision jewel-bearing movement with automatic temperature compensation and polished mirror-band dial.',
    specs: {
      'Dial Size (mm)': '150, 250',
      'Construction': 'Bayonet ring, optional Solid Front for 150mm',
      'Process Connection': '1/4", 3/8", 1/2" BSP/NPT (M), M20x1.5(M) — Lower',
      'Wetted Material': 'SS 316 / Beryllium Copper, optional Monel',
      'Dial & Pointer': 'Polished mirror band dial | Knife-edge micrometre pointer',
      'Movement': 'High-precision jewel bearing with automatic temp compensation',
      'Mounting': 'Standard stem, optional panel, bracket, surface'
    }
  },
  {
    id: 'chemical-diaphragm',
    page: 'Brochure P.06',
    category: 'diaphragm',
    type: 'flanged',
    image: 'images/industries/Chemical & Schaffer Diaphragm Gauge.png',
    name: 'Chemical & Schaffer Diaphragm Gauge',
    accuracy: 'Class 1.6 (1.6% F.S.)',
    dials: '100, 150 mm',
    protection: 'IP54 / Opt. IP65',
    summary: 'Chemical sealed, Flange type, SMS & Schaffer diaphragm gauge engineered for corrosive, viscous, or crystallizing media.',
    specs: {
      'Dial Size (mm)': '100, 150',
      'Construction': 'Open front cylindrical case, optional rear blow-out disc',
      'Flange Standard': '1/2" to 4" NB ANSI B16.5, DIN / BS Flange & SMS',
      'Diaphragm Material': 'SS 316L, optional PTFE lined / PTFE protected',
      'Process Connection': '1/4", 3/8", 1/2" BSP/NPT (M), M20x1.5(M) or Direct Flange',
      'Pointer & Movement': 'Micrometre adjustment pointer | SS 304 movement',
      'Mounting': 'Standard stem or direct flange'
    }
  },
  {
    id: 'electric-contact',
    page: 'Brochure P.07',
    category: 'digital',
    type: 'contact',
    name: 'Electric Contact Pressure Gauge',
    accuracy: 'Class 1.0 (1.0% F.S.)',
    dials: '100, 150 mm',
    protection: 'IP65 / IP66 / IP67',
    summary: 'Socket-welded SS316 gauge integrated with adjustable set-point electrical contacts for automated pump & alarm control.',
    specs: {
      'Dial Size (mm)': '100, 150',
      'Construction': 'Bayonet ring, optional solid front, SS socket & plastic knob',
      'Process Connection': '1/4", 3/8", 1/2" BSP/NPT (M), M20x1.5(M)',
      'Wetted Material': 'SS 316 connection, SS 316L tube',
      'Filling Liquids': 'Glycerine or Transformer Oil',
      'Permissible Temp': 'Ambient: -25…60°C | Medium: Max. 100°C',
      'Mounting': 'Standard stem, optional panel, bracket, surface'
    }
  },
  {
    id: 'digital',
    page: 'Brochure P.08',
    category: 'digital',
    type: 'digital',
    image: 'images/industries/digigtal pressure.png',
    name: 'Digital Pressure Gauge',
    accuracy: '±0.1 / 0.25 / 0.5 / 1.0% F.S.',
    dials: '80 mm (5-Digit LCD)',
    protection: 'IP65 / IP67',
    summary: 'High-precision piezoresistive sensor with large backlit 5-digit LCD, multi-unit switching (Bar, PSI, MPa, kg/cm²), and Peak Hold.',
    specs: {
      'Dial Size (mm)': '80 mm',
      'Display & Sensor': '5-digit Backlit LCD | High-precision piezoresistive sensor',
      'Pressure Units': 'Bar, PSI, MPa, kg/cm² (Zero, Peak Hold, Min/Max)',
      'Over-Pressure': 'Up to 150% F.S.',
      'Wetted Material': 'SS 316 / SS 304 (optional 316L)',
      'Process Connection': '1/4", 3/8", 1/2" BSP/NPT (M), M20x1.5(M) — Lower',
      'Mounting': 'Standard Bottom Mounting'
    }
  },
  {
    id: 'homogenizer',
    page: 'Brochure P.09',
    category: 'diaphragm',
    type: 'homogenizer',
    name: 'Homogenizer Gauge',
    accuracy: 'Class 1.6 (1.6% F.S.)',
    dials: '100 mm',
    protection: 'IP54 / Opt. IP65',
    summary: 'Sanitary stainless-steel diaphragm gauge with dedicated homogenizer unit connection for dairy, pharma, and high-pressure food lines.',
    specs: {
      'Dial Size (mm)': '100 mm',
      'Construction': 'Open front cylindrical case, optional blow-out disc',
      'Process Connection': 'Standard Homogenizer unit (others on request)',
      'Wetted Material': 'SS 316 connection, SS 316L diaphragm',
      'Overload Protection': '130% usable to full scale',
      'Mounting': 'Standard Homogenizer unit (Bottom)'
    }
  },
  {
    id: 'mrp',
    page: 'Brochure P.10',
    category: 'industrial',
    type: 'mrp',
    name: 'MRP Pressure Gauge',
    accuracy: 'Class 1.0 (1% F.S.)',
    dials: '100, 150, 250 mm',
    protection: 'IP65 / IP66 / IP67',
    summary: 'Equipped with a red Maximum Reading Pointer (MRP) to capture peak system pressure spikes alongside live pressure.',
    specs: {
      'Dial Size (mm)': '100, 150, 250',
      'Construction': 'Socket & case welded, snap action bayonet ring with blow-out disc',
      'Pointer': 'Aluminium black + red MRP Maximum Reading Pointer',
      'Wetted Material': 'SS 316, optional 316L',
      'Permissible Temp': 'Max. 200°C (dry), Max. 100°C (liquid filled)',
      'Filling & Options': 'Glycerine | Optional contacts & external zero adjustment'
    }
  },
  {
    id: 'bmt-gas',
    page: 'Brochure P.11',
    category: 'specialty',
    type: 'capillary',
    image: 'BMT & Gas Filled Gauge.png',
    name: 'BMT & Gas Filled Gauge',
    accuracy: 'Class 1.0 (1.0% F.S.)',
    dials: '63, 100, 150 mm',
    protection: 'IP65',
    summary: 'Vibration-resistant BMT & Gas-filled temperature/pressure gauge with SS 316L stem & capillary for pumps, compressors, and machinery.',
    specs: {
      'Dial Size (mm)': '63, 100, 150',
      'Construction': 'Snap action bayonet ring, optional solid front',
      'Stem & Capillary': 'Stainless Steel 316L',
      'Wetted Material': 'SS 316 connection, SS 304/316L case',
      'Filling Liquids': 'Glycerine, Gas and optional',
      'Permissible Temp': 'Ambient: -25…60°C | Medium: Max. 100°C'
    }
  },
  {
    id: 'capsule',
    page: 'Brochure P.12',
    category: 'specialty',
    type: 'dial-ss',
    name: 'Capsule Gauge',
    accuracy: 'Class 2.0 (2.5% F.S.)',
    dials: '63, 100, 150 mm',
    protection: 'IP54 / Opt. IP65',
    summary: 'High-sensitivity capsule-type sensing element designed for ultra-low gas, air, and differential pressure (mbar / mmWC).',
    specs: {
      'Dial Size (mm)': '63, 100, 150',
      'Construction': 'Open front cylindrical case, optional blow-out disc',
      'Process Connection': '1/4", 3/8", 1/2" BSP/NPT (M), DIN/ANSI Flange',
      'Wetted Material': 'SS 316 / 316L, optional PTFE lined & protected',
      'Application': 'Low-pressure gas, air, and draft measurement'
    }
  },
  {
    id: 'triclover',
    page: 'Brochure P.13',
    category: 'diaphragm',
    type: 'triclover',
    image: 'triclover.png',
    name: 'Triclover Sanitary Gauge',
    accuracy: 'Class 1.6 (1.6% F.S.)',
    dials: '63 mm',
    protection: 'IP54 / Opt. IP65',
    summary: 'Hygienic Tri-Clamp (50/63) smooth-finish diaphragm gauge engineered for quick installation in pharma, food, and biotech lines.',
    specs: {
      'Dial Size (mm)': '63 mm',
      'Construction': 'Open front cylindrical case, optional rear blow-out disc',
      'Triclover Flange': '50 / 63 and other sanitary flanges',
      'Process Connection': '1/4", 1/8", 3/8" BSP or Tri-Clamp (Bottom)',
      'Wetted Material': 'SS 316L diaphragm, optional PTFE protected'
    }
  },
  {
    id: 'magnehelic',
    page: 'Brochure P.14',
    category: 'specialty',
    type: 'magnehelic',
    name: 'Magnehelic Differential Gauge',
    accuracy: 'Class 2.0 (2.5% F.S.)',
    dials: '100 mm',
    protection: 'IP54 / Opt. IP65',
    summary: 'Low-friction magnetic-helix differential pressure gauge for cleanrooms, HVAC ducts, and non-corrosive air/gas filtration.',
    specs: {
      'Dial Size (mm)': '100 mm',
      'Construction': 'Open front cylindrical case, low-friction movement',
      'Process Connection': '1/4", 3/8", 1/2" BSP — Lower back',
      'Wetted Material': 'SS 316 optional 316L',
      'Application': 'Low differential pressure without external power'
    }
  },
  {
    id: 'compact-sealed',
    page: 'Brochure P.15',
    category: 'diaphragm',
    type: 'flanged',
    name: 'Compact Sealed Gauge',
    accuracy: 'Class 1.6 (1.6% F.S.)',
    dials: '100, 150 mm',
    protection: 'IP54 / Opt. IP65',
    summary: 'Space-saving compact diaphragm-sealed pressure gauge for corrosive chemical lines with stem or DIN/ANSI flange mounting.',
    specs: {
      'Dial Size (mm)': '100, 150',
      'Construction': 'Open front cylindrical case, optional blow-out disc',
      'Flange Standard': '1/2" to 4" NB ANSI B16.5, DIN / BS Flange',
      'Wetted Material': 'SS 316 / 316L, optional PTFE lined & protected',
      'Overload Protection': '130% usable to full scale'
    }
  }
];

function renderGaugeSvg(type) {
  if (type === 'digital') {
    return `
      <svg viewBox="0 0 120 140" aria-hidden="true">
        <circle cx="60" cy="56" r="46" fill="#061442" stroke="#94a3b8" stroke-width="4"/>
        <circle cx="60" cy="56" r="38" fill="#0b1f5c"/>
        <rect x="33" y="34" width="54" height="28" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
        <text x="60" y="53" text-anchor="middle" fill="#061442" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">10.00</text>
        <text x="60" y="76" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="7" font-weight="700">BAR / PSI</text>
        <rect x="52" y="102" width="16" height="22" rx="2" fill="#94a3b8"/>
        <rect x="49" y="124" width="22" height="6" rx="1" fill="#64748b"/>
      </svg>`;
  }
  const caseColor = type === 'dial-black' ? '#1e293b' : type === 'magnehelic' ? '#475569' : '#cbd5e1';
  const caseStroke = type === 'dial-black' ? '#0f172a' : '#64748b';
  const extraBottom =
    type === 'flanged'
      ? `<rect x="52" y="104" width="16" height="14" fill="#94a3b8"/><rect x="30" y="118" width="60" height="10" rx="2" fill="#64748b"/><rect x="50" y="128" width="20" height="8" fill="#94a3b8"/>`
      : type === 'triclover'
      ? `<rect x="54" y="104" width="12" height="16" fill="#94a3b8"/><ellipse cx="60" cy="124" rx="24" ry="6" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>`
      : type === 'homogenizer'
      ? `<rect x="53" y="104" width="14" height="24" fill="#94a3b8"/><rect x="47" y="128" width="26" height="7" rx="2" fill="#64748b"/>`
      : type === 'capillary'
      ? `<path d="M60 104 L60 132" stroke="#64748b" stroke-width="5"/><path d="M60 112 Q95 112 95 75" fill="none" stroke="#94a3b8" stroke-width="2.5"/>`
      : `<rect x="53" y="104" width="14" height="20" rx="2" fill="#94a3b8"/><rect x="49" y="124" width="22" height="6" rx="1" fill="#64748b"/>`;

  const mrpLine = type === 'mrp'
    ? `<line x1="60" y1="60" x2="86" y2="36" stroke="#d93829" stroke-width="2" stroke-dasharray="3 2"/>`
    : '';
  const contactKnob = type === 'contact'
    ? `<circle cx="60" cy="60" r="9" fill="#0f172a"/><rect x="14" y="54" width="10" height="12" rx="2" fill="#0f172a"/>`
    : '';

  return `
    <svg viewBox="0 0 120 140" aria-hidden="true">
      <circle cx="60" cy="60" r="46" fill="${caseColor}" stroke="${caseStroke}" stroke-width="3"/>
      <circle cx="60" cy="60" r="38" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <path d="M 33 82 A 34 34 0 1 1 87 82" fill="none" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="2 5"/>
      <text x="60" y="83" text-anchor="middle" fill="#061442" font-family="Space Grotesk, sans-serif" font-size="7" font-weight="700">DULUX</text>
      ${mrpLine}
      <g class="mini-needle">
        <polygon points="58,66 62,66 60.8,28 59.2,28" fill="#061442"/>
      </g>
      <circle cx="60" cy="60" r="5" fill="#0b57d0"/>
      ${contactKnob}
      ${extraBottom}
    </svg>`;
}

// Render 6 Curated Flagship Signature Series on Homepage
const FLAGSHIP_IDS = ['industrial', 'master', 'chemical-diaphragm', 'digital', 'triclover', 'bmt-gas'];
const catalogGrid = document.getElementById('catalogGrid');
function renderCatalog() {
  const list = PRODUCTS.filter(p => FLAGSHIP_IDS.includes(p.id));
  catalogGrid.innerHTML = list.map(p => `
    <article class="flagship-card" data-category="${p.category}">
      <div class="flagship-badge-row">
        <span class="flagship-tag">${p.page}</span>
        <span class="gauge-class-tag">${p.accuracy}</span>
      </div>
      <div class="gauge-visual">
        ${p.image
          ? `<img class="catalog-product-image" src="${p.image}" alt="${p.name}" loading="lazy" />`
          : renderGaugeSvg(p.type)}
      </div>
      <h3>${p.name}</h3>
      <p class="gauge-summary">${p.summary}</p>
      <div class="gauge-mini-specs">
        <div class="mini-spec-item">
          <span>DIAL SIZES</span>
          <strong>${p.dials}</strong>
        </div>
        <div class="mini-spec-item">
          <span>PROTECTION</span>
          <strong>${p.protection}</strong>
        </div>
      </div>
      <div class="gauge-card-actions">
        <button type="button" class="btn-card" onclick="openSpecModal('${p.id}')">Technical Datasheet</button>
        <button type="button" class="btn-card-quote" onclick="selectForQuote('${p.name}')">Quote</button>
      </div>
    </article>
  `).join('');
}

// Mega Menu & Footer category links -> switch Spotlight Explorer
document.querySelectorAll('[data-filter]').forEach(el => {
  el.addEventListener('click', () => {
    const map = {
      industrial: 'industrial-gauges',
      diaphragm: 'diaphragm-gauges',
      digital: 'transmitters',
      specialty: 'low-pressure'
    };
    const targetId = map[el.dataset.filter];
    if (targetId) {
      const tab = document.querySelector(`.range-tab[data-range="${targetId}"]`);
      if (tab) tab.click();
    }
  });
});

// Technical Datasheet Modal
const specModal = document.getElementById('specModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

window.openSpecModal = function(id) {
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return;
  const rows = Object.entries(p.specs)
    .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
    .join('');
  modalBody.innerHTML = `
    <span class="section-eyebrow">${p.page} • DULUX™ TECHNICAL SPECIFICATION</span>
    <h2 id="modalTitle" style="font-size:26px;margin-bottom:8px;">${p.name}</h2>
    <p style="color:#475569;margin-top:0;">${p.summary}</p>
    <table class="spec-table">
      <tbody>
        <tr><th>Accuracy Class</th><td><strong>${p.accuracy}</strong></td></tr>
        <tr><th>Protection Rating</th><td>${p.protection}</td></tr>
        ${rows}
      </tbody>
    </table>
    <div style="display:flex;gap:12px;flex-wrap:wrap;">
      <button type="button" class="btn btn-primary btn-lg" onclick="selectForQuote('${p.name}'); closeSpecModal();">
        Request Quote for ${p.name}
      </button>
      <a href="AERO instruments BROCHURE design.pdf.pdf" target="_blank" class="btn btn-card" style="flex:0 0 auto;padding:14px 20px;">
        Open Brochure PDF
      </a>
    </div>
  `;
  specModal.classList.add('open');
  specModal.setAttribute('aria-hidden', 'false');
};

window.closeSpecModal = function() {
  specModal.classList.remove('open');
  specModal.setAttribute('aria-hidden', 'true');
};

window.openCompanyModal = function() {
  modalBody.innerHTML = `
    <span class="section-eyebrow">AERO INSTRUMENTS • OFFICIAL CORPORATE DOSSIER</span>
    <h2 id="modalTitle" style="font-size:26px;margin-bottom:8px;">Aero Instruments (DULUX™)</h2>
    <p style="color:#475569;margin-top:0;">Leading Manufacturer and Exporter of Pressure Gauges, Diaphragm Pressure Gauges, Industrial Gauges, and Temperature Instrumentation.</p>
    <table class="spec-table">
      <tbody>
        <tr><th>Nature of Business</th><td>Manufacturer &amp; Exporter</td></tr>
        <tr><th>Legal Status of Firm</th><td>Partnership</td></tr>
        <tr><th>GST Registration Date</th><td>16-06-2018</td></tr>
        <tr><th>GST Number</th><td><code>24ABLFA7996B1Z8</code></td></tr>
        <tr><th>Import Export Code (IEC)</th><td><code>ABLFA7996B</code></td></tr>
        <tr><th>Annual Turnover</th><td>1.5 – 5 Cr INR</td></tr>
        <tr><th>Leadership</th><td>Alay Sanghavi (Owner) — +91 76000 70003<br/>Brijraj Raol — +91 95586 09669</td></tr>
        <tr><th>Factory / Regd. Office</th><td>E-15, D K Metro Estate, Nr. Sahyog Hotel, Chhatral GIDC, Chhatral - 382729, Gandhinagar, Gujarat, India</td></tr>
        <tr><th>Email &amp; Office Phone</th><td>aeroinstruments@yahoo.com • 08047634677</td></tr>
      </tbody>
    </table>
    <div style="display:flex;gap:12px;flex-wrap:wrap;">
      <a href="https://maps.google.com/?q=23.28016200,72.44187100" target="_blank" rel="noopener" class="btn btn-primary btn-lg">
        Get Directions on Google Maps
      </a>
      <a href="#enquiry" onclick="closeSpecModal()" class="btn btn-outline-blue btn-lg">
        Send Instant Enquiry
      </a>
    </div>
  `;
  specModal.classList.add('open');
  specModal.setAttribute('aria-hidden', 'false');
};

modalClose.addEventListener('click', closeSpecModal);
specModal.addEventListener('click', e => { if (e.target === specModal) closeSpecModal(); });

const quoteModal = document.getElementById('quoteModal');
const quoteModalClose = document.getElementById('quoteModalClose');
window.openQuoteModal = function() {
  quoteModal.classList.add('open');
  quoteModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
};
window.closeQuoteModal = function() {
  quoteModal.classList.remove('open');
  quoteModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
};
quoteModalClose.addEventListener('click', closeQuoteModal);
quoteModal.addEventListener('click', e => { if (e.target === quoteModal) closeQuoteModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeSpecModal();
    closeQuoteModal();
  }
});

window.selectForQuote = function(productName) {
  const select = document.getElementById('rfqProduct');
  for (const opt of select.options) {
    if (opt.value.toLowerCase().includes(productName.toLowerCase().split(' ')[0])) {
      select.value = opt.value;
      break;
    }
  }
  document.getElementById('enquiry').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('rfqDial').focus();
};

// Hero Live Pressure Simulator
const simTicks = document.getElementById('simTicks');
const simNeedle = document.getElementById('simNeedleGroup');
const simMrp = document.getElementById('simMrpGroup');
const pressureSlider = document.getElementById('pressureSlider');
const simKgVal = document.getElementById('simKgVal');
const simPsiVal = document.getElementById('simPsiVal');
const simAccVal = document.getElementById('simAccVal');
const simPctLabel = document.getElementById('simPctLabel');
const simStatusBadge = document.getElementById('simStatusBadge');
const simModelName = document.getElementById('simModelName');
const simClassText = document.getElementById('simClassText');

let currentMaxKg = 70;
let peakPct = 42;

function buildDialTicks() {
  let html = '';
  const totalTicks = 50;
  for (let i = 0; i <= totalTicks; i++) {
    const angle = -135 + (i / totalTicks) * 270;
    const isMajor = i % 5 === 0;
    const r1 = isMajor ? 112 : 118;
    const r2 = 124;
    const rad = (angle - 90) * (Math.PI / 180);
    const x1 = 160 + r1 * Math.cos(rad);
    const y1 = 160 + r1 * Math.sin(rad);
    const x2 = 160 + r2 * Math.cos(rad);
    const y2 = 160 + r2 * Math.sin(rad);
    html += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isMajor ? '#0f172a' : '#64748b'}" stroke-width="${isMajor ? 2.2 : 1}" />`;
    if (i % 10 === 0) {
      const lr = 94;
      const lx = 160 + lr * Math.cos(rad);
      const ly = 160 + lr * Math.sin(rad) + 4;
      const val = Math.round((i / totalTicks) * currentMaxKg);
      html += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" fill="#0f172a" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${val}</text>`;
    }
  }
  simTicks.innerHTML = html;
}

const simBarVal = document.getElementById('simBarVal');
const autoSweepBtn = document.getElementById('autoSweepBtn');
const resetMrpBtn = document.getElementById('resetMrpBtn');
let sweepTimer = null;
let sweepDir = 1;

function updateSimulator() {
  const pct = Number(pressureSlider.value);
  if (pct > peakPct) peakPct = pct;
  const clampedAngle = -135 + (Math.min(pct, 112) / 100) * 270;
  const mrpAngle = -135 + (Math.min(peakPct, 112) / 100) * 270;
  simNeedle.setAttribute('transform', `rotate(${clampedAngle} 160 160)`);
  simMrp.setAttribute('transform', `rotate(${mrpAngle} 160 160)`);

  const kg = (pct / 100) * currentMaxKg;
  const psi = kg * 14.2233;
  const bar = kg * 0.980665;
  simKgVal.textContent = kg.toFixed(1);
  simPsiVal.textContent = Math.round(psi);
  if (simBarVal) simBarVal.textContent = bar.toFixed(1);
  simPctLabel.textContent = `${pct}% F.S.`;

  if (pct > 100) {
    simStatusBadge.textContent = 'OVERLOAD ZONE';
    simStatusBadge.classList.add('overload');
  } else {
    simStatusBadge.textContent = 'NOMINAL';
    simStatusBadge.classList.remove('overload');
  }
}

function stopSweep() {
  if (sweepTimer) {
    clearInterval(sweepTimer);
    sweepTimer = null;
    if (autoSweepBtn) {
      autoSweepBtn.classList.remove('active');
      autoSweepBtn.querySelector('span:last-child').textContent = 'Auto-Sweep Test';
    }
  }
}

document.querySelectorAll('.sim-preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    stopSweep();
    pressureSlider.value = btn.dataset.pct;
    updateSimulator();
  });
});

if (autoSweepBtn) {
  autoSweepBtn.addEventListener('click', () => {
    if (sweepTimer) {
      stopSweep();
      return;
    }
    autoSweepBtn.classList.add('active');
    autoSweepBtn.querySelector('span:last-child').textContent = 'Stop Sweep';
    sweepTimer = setInterval(() => {
      let val = Number(pressureSlider.value) + sweepDir * 2;
      if (val >= 118) { val = 118; sweepDir = -1; }
      if (val <= 0) { val = 0; sweepDir = 1; }
      pressureSlider.value = val;
      updateSimulator();
    }, 45);
  });
}

if (resetMrpBtn) {
  resetMrpBtn.addEventListener('click', () => {
    peakPct = Number(pressureSlider.value);
    updateSimulator();
  });
}

document.querySelectorAll('.mode-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.mode-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentMaxKg = Number(tab.dataset.max);
    simAccVal.textContent = `±${tab.dataset.class}%`;
    simModelName.textContent = tab.dataset.name;
    simClassText.textContent = `CL ${tab.dataset.class} • EN 837-1`;
    peakPct = Number(pressureSlider.value);
    buildDialTicks();
    updateSimulator();
  });
});

pressureSlider.addEventListener('input', () => {
  stopSweep();
  updateSimulator();
});

// RFQ Form Handler
document.getElementById('rfqForm').addEventListener('submit', e => {
  e.preventDefault();
  const product = document.getElementById('rfqProduct').value;
  const name = document.getElementById('rfqName').value.trim();
  const feedback = document.getElementById('formFeedback');
  feedback.textContent = `Thank you, ${name}. Your enquiry for ${product} is ready — call +91 76000 70003 or email aeroinstruments@yahoo.com for immediate dispatch.`;
  e.target.reset();
});

// Sticky Header & Mobile Menu
const siteHeader = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 24);
});

const mobileToggle = document.getElementById('mobileToggle');
const mainNav = document.getElementById('mainNav');
const closeMobileMenu = () => {
  mainNav.classList.remove('mobile-open');
  mobileToggle.setAttribute('aria-expanded', 'false');
};
mobileToggle.setAttribute('aria-expanded', 'false');
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMobileMenu));
document.addEventListener('click', event => {
  if (mainNav.classList.contains('mobile-open') && !siteHeader.contains(event.target)) {
    closeMobileMenu();
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMobileMenu();
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) closeMobileMenu();
});

// Scroll Reveal Observer with alternating section directions
const revealSections = Array.from(document.querySelectorAll('main > section'));
const revealDirections = ['reveal-down', 'reveal-left', 'reveal-right'];
revealSections.forEach((section, sectionIndex) => {
  const direction = revealDirections[sectionIndex % revealDirections.length];
  const sectionTargets = section.querySelectorAll('.reveal').length
    ? Array.from(section.querySelectorAll('.reveal'))
    : [section];
  sectionTargets.forEach((el, itemIndex) => {
    el.classList.add('reveal');
    el.classList.add(direction);
    el.style.setProperty('--reveal-delay', `${Math.min(itemIndex, 5) * 70}ms`);
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Interactive 9-Category Product Range Explorer
const PRODUCT_RANGES = [
  {
    id: 'pressure-gauge',
    title: 'Pressure Gauge',
    count: '4 Series',
    eyebrow: 'STANDARD & DIGITAL PRESSURE',
    desc: 'Commercial, Economical, Digital LCD, and Maximum Reading Pointer (MRP) gauges for general utilities, OEM skids, and hydraulic systems.',
    dials: '40 – 250 mm',
    accuracy: 'Class 0.1 – 2.5%',
    protection: 'IP54 / IP65 / IP67',
    svgType: 'dial-black',
    image: 'images/industries/pressure  product.png',
    models: ['commercial', 'economical', 'digital', 'mrp']
  },
  {
    id: 'industrial-gauges',
    title: 'Industrial Gauges',
    count: '3 Series',
    eyebrow: 'HEAVY-DUTY & MASTER TEST',
    desc: 'Socket-and-case TIG welded SS316/316L gauges with blow-out discs, Class 0.25 Master Test gauges, and Electric Contact alarm gauges.',
    dials: '100, 150, 250 mm',
    accuracy: 'Class 0.25 – 1.0%',
    protection: 'IP65 / IP66 / IP67',
    svgType: 'dial-ss',
    image: 'images/industries/industrial gauge.png',
    models: ['industrial', 'master', 'electric-contact']
  },
  {
    id: 'diaphragm-gauges',
    title: 'Diaphragm Pressure Gauges',
    count: '4 Series',
    eyebrow: 'CHEMICAL, FLANGED & SANITARY',
    desc: 'Chemical Sealed, Schaffer Flange, Compact Sealed, Triclover 50/63, and Homogenizer gauges engineered for corrosive or sanitary lines.',
    dials: '63, 100, 150 mm',
    accuracy: 'Class 1.6 (1.6% F.S.)',
    protection: 'IP54 / Opt. IP65',
    svgType: 'flanged',
    image: 'images/industries/diagrapharm iamge .png',
    models: ['chemical-diaphragm', 'compact-sealed', 'triclover', 'homogenizer']
  },
  {
    id: 'temperature-gauge',
    title: 'Temperature Gauge',
    count: 'BMT & Gas',
    eyebrow: 'STEM & CAPILLARY SENSING',
    desc: 'Vibration-resistant BMT and Gas-Filled gauges with SS 316L stem & capillary for pumps, compressors, and process vessels.',
    dials: '63, 100, 150 mm',
    accuracy: 'Class 1.0 (1.0% F.S.)',
    protection: 'IP65 Weatherproof',
    svgType: 'capillary',
    image: 'images/industries/temprature.png',
    models: ['bmt-gas']
  },
  {
    id: 'low-pressure',
    title: 'Capsule & Magnehelic',
    count: '2 Series',
    eyebrow: 'LOW & DIFFERENTIAL PRESSURE',
    desc: 'High-sensitivity Capsule (mbar/mmWC) and Magnehelic differential gauges for cleanrooms, HVAC ducts, and non-corrosive gases.',
    dials: '63, 100, 150 mm',
    accuracy: 'Class 2.0 (2.5% F.S.)',
    protection: 'IP54 / Opt. IP65',
    svgType: 'magnehelic',
    image: 'images/industries/capsule.png',
    models: ['capsule', 'magnehelic']
  },
  {
    id: 'accessories',
    title: 'Pressure Gauge Accessories',
    count: 'Gas & Custom',
    eyebrow: 'SPECIALTY GASES & DIALS',
    desc: 'Oxygen & Acetylene oil-free gauges, Freon & Ammonia refrigeration gauges, and custom OEM dial scale markings.',
    dials: 'Custom Scales',
    accuracy: 'EN 837-1 Tested',
    protection: 'Oil-Free / SS316',
    svgType: 'mrp',
    image: 'images/industries/pressure gauge asscesories.png',
    models: ['industrial', 'mrp']
  },
  {
    id: 'thermocouples',
    title: 'Industrial Thermocouples',
    count: 'J / K / PT-100',
    eyebrow: 'PROCESS TEMPERATURE SENSORS',
    desc: 'Heavy-duty J-Type, K-Type thermocouples and PT-100 RTD assemblies built for boilers, reactors, and extrusion machinery.',
    dials: 'Custom Immersion',
    accuracy: 'Class A / IEC 60584',
    protection: 'SS 316 Sheath',
    svgType: 'capillary',
    image: 'images/industries/Industrial Thermocouples.png',
    models: ['bmt-gas']
  },
  {
    id: 'cock-syphon',
    title: 'Gauge Cock & SS Syphon Tube',
    count: 'Hook-Up',
    eyebrow: 'ISOLATION & THERMAL BARRIER',
    desc: 'Brass/SS316 two-way & three-way gauge cocks plus U-type and pigtail SS syphon tubes to protect gauges from live steam.',
    dials: '1/4" – 1/2" BSP/NPT',
    accuracy: 'High-Pressure Rated',
    protection: 'SS 304 / SS 316',
    svgType: 'triclover',
    image: 'images/industries/gauge cock.png',
    models: ['industrial', 'economical']
  },
  {
    id: 'transmitters',
    title: 'Transmitters',
    count: '4–20mA',
    eyebrow: 'DIGITAL & PLC INTEGRATION',
    desc: 'Industrial 4–20mA pressure transmitters and digital piezoresistive gauges with Peak Hold and Min/Max functions.',
    dials: '80 mm / Inline',
    accuracy: '±0.1 – 0.5% F.S.',
    protection: 'IP65 / IP67',
    svgType: 'digital',
    image: 'images/industries/transmiiters.png',
    models: ['digital', 'electric-contact']
  }
];

function renderSpotlight(rangeId) {
  const r = PRODUCT_RANGES.find(item => item.id === rangeId) || PRODUCT_RANGES[0];
  const spotlight = document.getElementById('rangeSpotlight');
  if (!spotlight) return;
  const modelChips = r.models.map(mId => {
    const prod = PRODUCTS.find(p => p.id === mId);
    if (!prod) return '';
    return `<button type="button" class="spotlight-model-chip" onclick="openSpecModal('${prod.id}')">${prod.name} ↗</button>`;
  }).join('');

  spotlight.innerHTML = `
    <div>
      <div class="spotlight-top">
        <div>
          <span class="spotlight-eyebrow">${r.eyebrow}</span>
          <h3>${r.title}</h3>
          <p>${r.desc}</p>
        </div>
        <div class="spotlight-visual">
          ${r.image
            ? `<img class="spotlight-product-image" src="${r.image}" alt="${r.title}" loading="lazy" />`
            : renderGaugeSvg(r.svgType)}
        </div>
      </div>
      <div class="spotlight-specs">
        <div class="spotlight-spec-box"><span>DIAL / SIZE</span><strong>${r.dials}</strong></div>
        <div class="spotlight-spec-box"><span>ACCURACY / SPEC</span><strong>${r.accuracy}</strong></div>
        <div class="spotlight-spec-box"><span>PROTECTION</span><strong>${r.protection}</strong></div>
      </div>
      <div class="spotlight-models">${modelChips}</div>
    </div>
    <div class="spotlight-actions">
      <button type="button" class="btn btn-primary btn-sm" onclick="selectForQuote('${r.title}')">
        Request Quote for ${r.title} →
      </button>
      <a href="AERO instruments BROCHURE design.pdf.pdf" target="_blank" class="btn btn-outline-blue btn-sm">
        Download Brochure PDF
      </a>
    </div>
  `;
}

function initRangeExplorer() {
  const nav = document.getElementById('rangeNav');
  if (!nav) return;
  nav.innerHTML = PRODUCT_RANGES.map((r, idx) => `
    <button type="button" class="range-tab ${idx === 0 ? 'active' : ''}" data-range="${r.id}">
      <span>${r.title}</span>
      <span class="range-tab-count">${r.count}</span>
    </button>
  `).join('');

  const tabs = nav.querySelectorAll('.range-tab');
  tabs.forEach(tab => {
    const activate = () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderSpotlight(tab.dataset.range);
    };
    tab.addEventListener('click', activate);
    tab.addEventListener('mouseenter', activate);
  });

  renderSpotlight(PRODUCT_RANGES[0].id);
}

// Industries Photo Cards Grid + Sector Modal (04B / Industries We Serve)
const SECTORS = [
  {
    num: '01',
    code: '01 / CHEMICAL & PETROCHEMICAL',
    title: 'Chemical & Petrochemical',
    tag: 'PTFE & SS 316L Seals',
    image: 'images/industries/chemincallll.png',
    desc: 'Engineered with PTFE-lined diaphragm seals, SS 316L wetted parts, and TIG-welded socket-case joints to resist corrosive acids, solvents, and crystallizing slurries.',
    wetted: 'SS 316L / Monel / PTFE',
    standard: 'ANSI B16.5 / DIN Flange',
    protection: 'IP65 / IP66 / IP67',
    models: ['chemical-diaphragm', 'compact-sealed', 'industrial'],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/></svg>`
  },
  {
    num: '02',
    code: '02 / PHARMACEUTICAL & BIOTECH',
    title: 'Pharmaceutical & Biotech',
    tag: 'Tri-Clamp & Cleanroom',
    image: 'images/industries/pharmasueticaks.png',
    desc: 'Hygienic Triclover 50/63 gauges with smooth crevice-free surface finish alongside Magnehelic differential gauges for sterile cleanroom pressure cascades.',
    wetted: 'SS 316L Sanitary Polish',
    standard: 'Tri-Clamp 50/63 • CIP/SIP',
    protection: 'IP65 Washdown',
    models: ['triclover', 'magnehelic', 'digital'],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`
  },
  {
    num: '03',
    code: '03 / DAIRY & HOMOGENIZERS',
    title: 'Dairy & Homogenizers',
    tag: 'Sanitary High-Pressure',
    image: 'images/industries/dairy.png',
    desc: 'Purpose-built Homogenizer Unit diaphragm gauges engineered to withstand intense high-pressure pulsation spikes and daily sanitary washdowns.',
    wetted: 'SS 316L Diaphragm',
    standard: 'Standard Homogenizer Unit',
    protection: '130% Overload • IP65',
    models: ['homogenizer', 'triclover'],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
  },
  {
    num: '04',
    code: '04 / HVAC, CLEANROOMS & GASES',
    title: 'HVAC, Cleanrooms & Gases',
    tag: 'mbar / mmWC & Gas Dials',
    image: 'images/industries/hvac.png',
    desc: 'High-sensitivity Capsule (mbar/mmWC) and Magnehelic low-differential gauges plus oil-free Oxygen, Acetylene, Freon, and Ammonia service instruments.',
    wetted: 'SS 316L / Brass Oil-Free',
    standard: 'mbar / mmWC / Gas Scales',
    protection: 'Class 2.0 • IP54 / IP65',
    models: ['capsule', 'magnehelic'],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`
  },
  {
    num: '05',
    code: '05 / PUMPS, COMPRESSORS & POWER',
    title: 'Pumps, Compressors & Power',
    tag: 'Glycerine & Syphon Rated',
    image: 'images/industries/pumps.png',
    desc: 'Glycerine-damped Industrial, MRP, and Electric Contact gauges paired with SS Syphon tubes to eliminate steam thermal shock and hydraulic vibration.',
    wetted: 'SS 316 / Beryllium Copper',
    standard: 'EN 837-1 • 130% Overload',
    protection: 'IP65 / IP67 • Blow-Out Disc',
    models: ['industrial', 'mrp', 'electric-contact', 'bmt-gas'],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`
  },
  {
    num: '06',
    code: '06 / CALIBRATION & TESTING LABS',
    title: 'Calibration & Testing Labs',
    tag: 'Class 0.25 & ±0.1% Digital',
    image: 'images/industries/calibration.png',
    desc: 'Reference-grade Class 0.25 Master Test gauges with mirror-band parallax-free dials and ±0.1% Digital Peak-Hold gauges for QA verification benches.',
    wetted: 'SS 316 / Monel / Jewel Bearing',
    standard: 'Class 0.25 & ±0.1% F.S.',
    protection: '150% F.S. Digital Overload',
    models: ['master', 'digital'],
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`
  }
];

window.openSectorModal = function(num) {
  const s = SECTORS.find(item => item.num === num);
  if (!s) return;
  const modelBtns = s.models.map(mId => {
    const prod = PRODUCTS.find(p => p.id === mId);
    if (!prod) return '';
    return `<button type="button" class="btn btn-card" style="flex:0 0 auto;" onclick="openSpecModal('${prod.id}')">${prod.name} Spec ↗</button>`;
  }).join('');

  modalBody.innerHTML = `
    <span class="section-eyebrow">${s.code}</span>
    <h2 id="modalTitle" style="font-size:26px;margin-bottom:8px;">${s.title}</h2>
    <p style="color:#475569;margin-top:0;">${s.desc}</p>
    <img src="${s.image}" alt="${s.title}" style="width:100%;height:200px;object-fit:cover;border-radius:12px;margin:12px 0 16px;" />
    <table class="spec-table">
      <tbody>
        <tr><th>Wetted Metallurgy</th><td>${s.wetted}</td></tr>
        <tr><th>Process Standard</th><td>${s.standard}</td></tr>
        <tr><th>Protection / Class</th><td>${s.protection}</td></tr>
      </tbody>
    </table>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;">${modelBtns}</div>
    <button type="button" class="btn btn-primary btn-lg" onclick="selectForQuote('${s.title}'); closeSpecModal();">
      Request Quote for ${s.title}
    </button>
  `;
  specModal.classList.add('open');
  specModal.setAttribute('aria-hidden', 'false');
};

function initSectorGrid() {
  const grid = document.getElementById('sectorShowcase');
  if (!grid) return;

  const first = SECTORS[0];
  grid.innerHTML = `
    <div class="sector-showcase-visual">
      <img class="sector-showcase-image" id="sectorShowcaseImage" src="${first.image}" alt="${first.title}" />
      <div class="sector-showcase-overlay"></div>
      <div class="sector-showcase-caption">
        <span class="sector-showcase-code" id="sectorShowcaseCode">INDUSTRIES WE SERVE</span>
        <h3 id="sectorShowcaseTitle">${first.title}</h3>
        <button class="sector-showcase-action" id="sectorShowcaseAction" type="button">Explore Industry <b>→</b></button>
      </div>
    </div>
    <div class="sector-category-list" role="tablist" aria-label="Industries we serve">
      ${SECTORS.map(s => `
        <button class="sector-category-item${s.num === first.num ? ' active' : ''}" type="button" role="tab" aria-selected="${s.num === first.num}" data-sector-select="${s.num}">
          <span class="sector-category-number">${s.num}</span>
          <span class="sector-category-name">${s.title}</span>
          <span class="sector-category-arrow" aria-hidden="true">↗</span>
        </button>
      `).join('')}
    </div>
  `;

  const action = document.getElementById('sectorShowcaseAction');
  const categoryButtons = grid.querySelectorAll('[data-sector-select]');
  categoryButtons.forEach(button => {
    const activateSector = () => selectSector(button.dataset.sectorSelect);
    button.addEventListener('click', activateSector);
    button.addEventListener('pointerenter', activateSector);
    button.addEventListener('focus', activateSector);
  });

  let sectorSwapTimer;
  window.selectSector = function(num) {
    const sector = SECTORS.find(item => item.num === num);
    if (!sector) return;

    const image = document.getElementById('sectorShowcaseImage');
    const code = document.getElementById('sectorShowcaseCode');
    const title = document.getElementById('sectorShowcaseTitle');
    if (!image || !code || !title) return;

    window.clearTimeout(sectorSwapTimer);
    image.classList.add('is-changing');
    sectorSwapTimer = window.setTimeout(() => {
      image.src = sector.image;
      image.alt = sector.title;
      code.textContent = 'INDUSTRIES WE SERVE';
      title.textContent = sector.title;
      image.classList.remove('is-changing');
    }, 160);

    categoryButtons.forEach(button => {
      const isActive = button.dataset.sectorSelect === sector.num;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-selected', String(isActive));
    });
    action.onclick = () => openSectorModal(sector.num);
  };

  action.onclick = () => openSectorModal(first.num);
}

// Initialize
buildDialTicks();
updateSimulator();
initRangeExplorer();
initSectorGrid();
renderCatalog('all');
