// DULUX™ - Interactive Engineering & Catalog Script

const PRODUCT_SLUGS = {
  commercial: 'commercial-pressure-gauge.html',
  economical: 'economical-pressure-gauge.html',
  'economical-brass': 'economical-pressure-gauge-brass.html',
  industrial: 'industrial-pressure-gauge.html',
  master: 'stainless-steel-test-master-gauge.html',
  'chemical-sealed': 'chemical-sealed.html',
  'flange-type': 'flange-type.html',
  'sms-schaffer-diaphragm': 'sms-schaffer-diaphragm-gauge.html',
  'electric-contact': 'electric-contact-pressure-gauge.html',
  digital: 'digital-pressure-gauge.html',
  homogenizer: 'homogenizer-gauge.html',
  mrp: 'mrp-pressure-gauge.html',
  'bmt-gas': 'bmt-bimetal-temperature-gauge.html',
  'gas-filled-temperature': 'gas-filled-temperature-gauge.html',
  'electric-contact-temperature': 'electric-contact-temperature-gauge.html',
  capsule: 'capsule-gauge.html',
  triclover: 'triclover-gauge.html',
  magnehelic: 'magnehelic-gauge.html',
  'compact-sealed': 'compact-sealed-gauge.html'
};

const PRODUCTS = [
  {
    "id": "commercial",
    "page": "Brochure P.02",
    "category": "industrial",
    "categoryLabel": "Industrial & Master",
    "type": "dial-black",
    "image": "images/Commercial Pressure Gauge.png",
    "gallery": [
      "images/Commercial Pressure Gauge.png",
      "images/image copy 5.png",
      "images/image copy 8.png"
    ],
    "name": "Commercial Pressure Gauge",
    "accuracy": "Class 2.5 (2.5%)",
    "dials": "40, 50, 63, 100, 150, 250 mm",
    "protection": "IP54",
    "summary": "Rugged black-finished steel or optional stainless-steel case with standard dual scale (PSI & kg/cm²) and 130% overload protection for OEM & commercial utility lines.",
    "features": [
      "Rugged construction",
      "Protection IP54",
      "Overload protection 130%",
      "Standard dial dual scale (psi, kg/cm²)",
      "Dry configuration",
      "Bar / kPa / MPa"
    ],
    "generalSpecs": {
      "Dial Size in mm": "40, 50, 63, 100, 150, 250",
      "Range": "-1 to 0, 0-1 to 0-400 Bar",
      "Construction": "Open front with push-in ring",
      "Process Connection": "1/8\", 1/4\", 3/8\", 1/2\" BSP / NPT (M) — Others on request",
      "Connection Location": "Bottom and Centre Back",
      "Accuracy": "Class 2.5 (2.5%)",
      "Protection According": "IP54",
      "Execution": "Dry",
      "Mounting": "Bottom / Center Back (optional panel, bracket, surface)"
    },
    "materialSpecs": {
      "Pressure Connection": "Copper Alloy (Brass), optional Stainless Steel 316",
      "Tube": "Copper Alloy (Phosphorus Bronze), optional Stainless Steel 316",
      "Bourdon Tube & Socket": "Copper Alloy",
      "Case & Bezel": "Steel Black powder coated, optional Stainless Steel case",
      "Window": "Instrument glass, optional polycarbonate cap",
      "Dial": "Aluminium, black markings on white background",
      "Pointer": "Aluminium, black",
      "Movement": "Brass, optional Stainless Steel"
    },
    "permissibleSpecs": {
      "Ambient Temperature": "-25 … 60 °C",
      "Medium Temperature": "Max. 65 °C",
      "Storage Temperature": "-40 … 65 °C",
      "Temperature Effect": "Max. 0.3% / 10 K"
    },
    "slug": "commercial-pressure-gauge.html"
  },
  {
    "id": "economical",
    "page": "Brochure P.03",
    "category": "industrial",
    "categoryLabel": "Industrial & Master",
    "type": "dial-ss",
    "image": "images/Econ omical Pressure Gauge.png",
    "name": "Economical Pressure Gauge",
    "accuracy": "Class 1.6 (1.6% F.S.)",
    "dials": "50, 63, 100, 150 mm",
    "protection": "IP65",
    "summary": "Open-front cylindrical stainless-steel gauge with crimp / bayonet bezel ring, SS304/316L measuring system, and dry or liquid-filled operation usable to full scale.",
    "features": [
      "Rugged stainless steel construction",
      "Protection IP65",
      "Usable to full scale",
      "Overload protection 130%",
      "Dry or liquid filled",
      "Measuring system stainless steel"
    ],
    "generalSpecs": {
      "Dial Size in mm": "50, 63, 100, 150",
      "Range": "-1 to 0, 0-1 to 0-1600 Bar",
      "Construction": "Open front cylindrical case with crimp / bayonet bezel ring",
      "Process Connection": "1/8\", 1/4\" BSP / NPT (M) | 1/4\", 3/8\", 1/2\" BSP / NPT (M), M20x1.5 (M)",
      "Connection Location": "Bottom, Lower Back, Centre Back",
      "Accuracy": "Class 1.6 (1.6% F.S.)",
      "Protection According": "IP65",
      "Filling Liquids": "Glycerine, Silicone",
      "Mounting": "Optional panel, bracket, surface or others on request"
    },
    "materialSpecs": {
      "Pressure Connection": "Stainless Steel 304, 316, 316L",
      "Tube": "Stainless Steel 316, optional 316L",
      "Case / Bayonet Ring": "Stainless Steel 304, optional 316L",
      "Window": "Acrylic glass, optional laminated safety glass",
      "Dial": "Aluminium, black markings on white background",
      "Pointer": "Plastic, Aluminium, black",
      "Movement": "Stainless Steel 304"
    },
    "permissibleSpecs": {
      "Ambient Temperature": "-25 … 60 °C",
      "Medium Temperature": "Max. 100 °C",
      "Storage Temperature": "-40 … 60 °C",
      "Temperature Effect": "Max. 0.3% / 10 K"
    },
    "slug": "economical-pressure-gauge.html"
  },
  {
    "id": "economical-brass",
    "page": "Brochure P.03",
    "category": "industrial",
    "categoryLabel": "Industrial & Master",
    "type": "dial-ss",
    "image": "images/Econ omical Pressure Gauge.png",
    "name": "Economical Pressure Gauge Brass",
    "accuracy": "Class 1.6 (1.6% F.S.)",
    "dials": "50, 63, 100, 150 mm",
    "protection": "IP65",
    "summary": "Open-front cylindrical brass gauge with crimp / bayonet bezel ring, Brass measuring system, and dry or liquid-filled operation usable to full scale.",
    "features": [
      "Rugged Brass construction",
      "Protection IP65",
      "Usable to full scale",
      "Overload protection 130%",
      "Dry or liquid filled",
      "Measuring system Brass"
    ],
    "generalSpecs": {
      "Dial Size in mm": "50, 63, 100, 150",
      "Range": "-1 to 0, 0-1 to 0-1600 Bar",
      "Construction": "Open front cylindrical case with crimp / bayonet bezel ring",
      "Process Connection": "1/8\", 1/4\" BSP / NPT (M) | 1/4\", 3/8\", 1/2\" BSP / NPT (M), M20x1.5 (M)",
      "Connection Location": "Bottom, Lower Back, Centre Back",
      "Accuracy": "Class 1.6 (1.6% F.S.)",
      "Protection According": "IP65",
      "Filling Liquids": "Glycerine, Silicone",
      "Mounting": "Optional panel, bracket, surface or others on request"
    },
    "materialSpecs": {
      "Pressure Connection": "Brass",
      "Tube": "Brass",
      "Case / Bayonet Ring": "Brass",
      "Window": "Acrylic glass, optional laminated safety glass",
      "Dial": "Aluminium, black markings on white background",
      "Pointer": "Plastic, Aluminium, black",
      "Movement": "Brass"
    },
    "permissibleSpecs": {
      "Ambient Temperature": "-25 … 60 °C",
      "Medium Temperature": "Max. 100 °C",
      "Storage Temperature": "-40 … 60 °C",
      "Temperature Effect": "Max. 0.3% / 10 K"
    },
    "slug": "economical-pressure-gauge-brass.html"
  },
  {
    "id": "industrial",
    "page": "Brochure P.04",
    "category": "industrial",
    "categoryLabel": "Industrial & Master",
    "type": "dial-ss",
    "image": "images/Industrial Pressure Gauge.png",
    "name": "Industrial Pressure Gauge",
    "accuracy": "Class 1.0 (1.0% F.S.)",
    "dials": "100, 150, 250 mm",
    "protection": "IP65 / IP66 / IP67",
    "summary": "Heavy-duty socket-and-case welded stainless-steel gauge with snap-action bayonet ring, rear blow-out disc, and optional electrical contacts or external zero adjustment.",
    "features": [
      "Rugged stainless steel construction",
      "Socket and case welded",
      "Protection IP65, IP66 and IP67",
      "Usable to full scale",
      "Overload protection 130%",
      "Dry or liquid filled",
      "Optional contacts",
      "Optional external Zero Adjustment"
    ],
    "generalSpecs": {
      "Dial Size in mm": "100, 150, 250",
      "Range": "-1 to 0, 0-1 to 0-1600 Bar",
      "Construction": "Open front cylindrical case with snap action bayonet ring with blow-out disc",
      "Process Connection": "1/8\", 1/4\", 3/8\", 1/2\" BSP / NPT (M), M20x1.5 (M) — Others on request",
      "Connection Location": "Lower Back, Bottom",
      "Accuracy": "Class 1.0 (1.0% F.S.)",
      "Protection According": "IP65 / IP66 / IP67",
      "Filling Liquids": "Glycerine",
      "Mounting": "Standard stem, optional panel, bracket, surface or others on request"
    },
    "materialSpecs": {
      "Pressure Connection": "Stainless Steel 316, optional 316L",
      "Tube": "Stainless Steel 316, optional 316L",
      "Pressure / Bayonet Ring": "Stainless Steel 304, optional 316L",
      "Window": "Toughened glass, optional Safety Glass, acrylic glass",
      "Dial": "Aluminium, black markings on white background, others on request",
      "Pointer": "Aluminium, black, optional micrometre adjustment",
      "Movement": "Stainless Steel"
    },
    "permissibleSpecs": {
      "Ambient Temperature": "-25 … 60 °C",
      "Medium Temperature": "Max. 200 °C (dry), Max. 100 °C (for liquid filled)",
      "Storage Temperature": "-40 … 60 °C",
      "Temperature Effect": "Max. 0.3% / 10 K"
    },
    "slug": "industrial-pressure-gauge.html"
  },
  {
    "id": "master",
    "page": "Brochure P.05",
    "category": "industrial",
    "categoryLabel": "Industrial & Master",
    "type": "dial-master",
    "image": "images/Stain l e ss Steel Test & Master.png",
    "name": "Stainless Steel Test & Master Gauge",
    "accuracy": "Class 0.25 (0.25% F.S.)",
    "dials": "150, 250 mm",
    "protection": "IP68",
    "summary": "Precision laboratory and calibration master gauge built with jewel-bearing temperature-compensated movement, mirror-band anti-parallax dial, and knife-edge pointer.",
    "features": [
      "Rugged stainless steel construction",
      "Protection IP68 (Dry execution)",
      "Reference Standard EN837-1",
      "Jewel Bearing precision movement",
      "Usable to full scale & easy calibration access",
      "Ambient temperature compensation & optional Zero Adjustment"
    ],
    "generalSpecs": {
      "Dial Size in mm": "150, 250",
      "Range": "-1 to 0, 0-1 to 0-1600 Bar",
      "Reference Standard": "EN837-1",
      "Construction": "Open front cylindrical case with snap action bayonet ring (optional Solid front for 150 mm)",
      "Process Connection": "1/2\" BSP / NPT",
      "Connection Location": "Bottom / Lower Back",
      "Accuracy": "Class 0.25 (0.25% F.S.)",
      "Protection According": "IP68",
      "Execution": "Dry",
      "Mounting": "Bottom / Lower Back (optional panel, bracket, surface)"
    },
    "materialSpecs": {
      "Pressure Connection": "Stainless Steel 316, optional Monel",
      "Tube": "Beryllium Copper & SS316L / Copper alloy",
      "Bourdon Tube & Socket": "Beryllium Copper & SS316L / Copper alloy",
      "Welded Case & Bezel": "SS304 / Steel Case Powder coated",
      "Window": "Instrument glass, optional laminated safety glass, acrylic glass",
      "Dial": "Aluminium, black markings on white background, with polished mirror band",
      "Pointer": "Aluminium, black knife edge, optional micrometre adjustment, others on request",
      "Movement": "Jewel Bearing (High precision with temperature compensation)",
      "Note": "Dial with anti-parallax mirror band, Knife Edge Micro Adjust. Pointer"
    },
    "permissibleSpecs": {
      "Ambient Temperature": "-25 … 60 °C",
      "Medium Temperature": "Max. 100 °C",
      "Storage Temperature": "-40 … 60 °C",
      "Temperature Effect": "Automatic compensated"
    },
    "slug": "stainless-steel-test-master-gauge.html"
  },
  {
    "id": "chemical-sealed",
    "page": "Brochure P.06",
    "category": "diaphragm",
    "categoryLabel": "Diaphragm & Sanitary",
    "type": "flanged",
    "image": "images/Chemical Sealed Gauge.png",
    "gallery": [
      "images/Chemical Sealed Gauge.png",
      "images/image copy 3.png"
    ],
    "name": "Chemical Sealed",
    "accuracy": "Class 1.0 (1.0% F.S.)",
    "dials": "100, 150 mm",
    "protection": "IP54 / Opt. IP65",
    "summary": "Chemical sealed diaphragm pressure gauge engineered to isolate the sensing element from corrosive, viscous, or crystallizing process media.",
    "features": [
      "Stainless steel construction",
      "Suitable for corrosive environments",
      "Protection IP54 (Optional IP65)",
      "Usable to full scale",
      "Overload protection 130%"
    ],
    "generalSpecs": {
      "Dial Size in mm": "100, 150",
      "Range": "-1 to 0, 0-1 to 0-1600 Bar",
      "Construction": "Open front cylindrical case, optional with blow-out disc at the back",
      "Process Connection": "1/4\", 3/8\", 1/2\" BSP / NPT (M), M20x1.5 (M) — Others on request",
      "Connection Location": "Lower, back",
      "Accuracy": "Class 1.0 (1.0% F.S.)",
      "Protection According": "IP54, Optional IP65",
      "Mounting": "Standard stem"
    },
    "materialSpecs": {
      "Process Connection": "Stainless Steel 304/316, optional Stainless Steel 316L, PTFE lined",
      "Diaphragm": "Stainless Steel 316L, optional PTFE protected",
      "Case / Bayonet Ring": "Stainless Steel 304, optional 316L",
      "Window": "Instrument glass, optional laminated safety glass",
      "Dial": "Aluminium, black markings on white background",
      "Pointer": "Aluminium, black, optional micrometre adjustment",
      "Movement": "Stainless Steel 304"
    },
    "permissibleSpecs": null,
    "slug": "chemical-sealed.html"
  },
  {
    "id": "flange-type",
    "page": "Brochure P.06",
    "category": "diaphragm",
    "categoryLabel": "Diaphragm & Sanitary",
    "type": "flanged",
    "image": "images/Flange Type Gauge.png",
    "name": "Flange Type Sealed",
    "accuracy": "Class 1.6 (1.6% F.S.)",
    "dials": "100, 150 mm",
    "protection": "IP65",
    "summary": "Fully welded integral diaphragm-seal flanged pressure gauge (EN837-1) with Silicon Oil fill for corrosive chemical lines, slurries, and tank mounting.",
    "features": [
      "Fully welded integral diaphragm seal construction",
      "SS316 / SS304 / Monel flange MOC (ANSI B16.5, DIN/BS)",
      "Ingress Protection IP65 (Filled / Dry)",
      "Seal Filling Liquid: Silicon Oil",
      "Reference Standard EN837-1",
      "Overload protection 130%"
    ],
    "generalSpecs": {
      "Dial Size in mm": "100, 150",
      "Range": "-1 to 0, 0-1 to 0-250 Bar",
      "Reference Standard": "EN837-1",
      "Construction": "Open front cylindrical case, optional with blow-out disc at the back",
      "Instrument Connection": "1/2\" BSP / NPT & Special Threads",
      "Process Connection": "Flange size & class, MOC: SS316 / SS304 / Monel",
      "Connection Location": "Bottom / Center Back",
      "Accuracy": "Class 1.6 (1.6% F.S.)",
      "Protection According": "IP65",
      "Execution": "Filled / Dry",
      "Seal Filling Liquid": "Silicon Oil",
      "Mounting": "Bottom / Center Back (Direct flange)"
    },
    "materialSpecs": {
      "Process Connection": "Flange size & class, MOC: SS316 / SS304 / Monel",
      "Bourdon Tube & Socket": "SS316",
      "Diaphragm": "Stainless Steel 316L, optional PTFE protected",
      "Case / Bayonet Ring": "Stainless Steel 304, optional 316L",
      "Window": "Instrument glass, optional laminated safety glass",
      "Dial": "Aluminium, black markings on white background",
      "Pointer": "Aluminium, black, optional micrometre adjustment",
      "Movement": "Stainless Steel 304",
      "Flange": "1/2\" to 4\" NB ANSI B16.5 DIN/BS Flange and other on request",
      "Note": "Fully Welded"
    },
    "permissibleSpecs": null,
    "slug": "flange-type.html"
  },
  {
    "id": "sms-schaffer-diaphragm",
    "page": "Brochure P.06",
    "category": "diaphragm",
    "categoryLabel": "Diaphragm & Sanitary",
    "type": "flanged",
    "image": "images/image copy 6.png",
    "name": "Schaffer Diaphragm Gauge",
    "accuracy": "Class 1.6 (±1.6%)",
    "dials": "100, 150 mm",
    "protection": "IP54 / Opt. IP65",
    "summary": "Machined-flange Schaffer diaphragm pressure gauge with TIG-welded SS304/SS316 shank & cap, engineered for 0–25 mbar to 0–16 bar process measurement and suitable for PTFE lining.",
    "features": [
      "SS304 / SS316 construction — Shank & Cap TIG welded",
      "Range 0–25 mbar to 0–16 bar",
      "Suitable for PTFE Lining",
      "Dry / Weatherproof execution",
      "Protection IP54 (Optional IP65)",
      "Overload protection 130%"
    ],
    "generalSpecs": {
      "Dial Size in mm": "100, 150",
      "Range": "0-25 mbar to 0-16 bar",
      "Construction": "Open front cylindrical case, optional with blow-out disc at the back",
      "Process Connection": "1/4\" BSP / NPT",
      "Connection Location": "Bottom",
      "Accuracy": "Class 1.6 (±1.6%)",
      "Repeatability": "±1.6%",
      "Protection According": "IP54, Optional IP65",
      "Execution": "Dry / Weatherproof",
      "Mounting": "Bottom"
    },
    "materialSpecs": {
      "Process Connection": "Stainless Steel 304/316, optional Stainless Steel 316L",
      "Sensing Element": "SS316 / Stainless Steel 316L",
      "Case & Bezel": "SS304 / SS316 — Shank & Cap TIG welded",
      "Window": "Instrument glass, optional laminated safety glass",
      "Dial": "Aluminium, black markings on white background",
      "Pointer": "Aluminium, black, optional micrometre adjustment",
      "Movement": "Stainless Steel 304",
      "Note": "This Model is Suitable for PTFE Lining"
    },
    "permissibleSpecs": null,
    "slug": "sms-schaffer-diaphragm-gauge.html"
  },
  {
    "id": "electric-contact",
    "page": "Brochure P.07",
    "category": "digital",
    "categoryLabel": "Digital & Contact",
    "type": "contact",
    "image": "images/Electr ic Contact Pressure Gauge.png",
    "name": "Electric Contact Pressure Gauge",
    "accuracy": "Class 1.0 (1.0% F.S.)",
    "dials": "100, 150 mm",
    "protection": "IP68",
    "summary": "Dome-style socket-and-case TIG-welded stainless-steel gauge fitted with adjustable magnetic/inductive electrical contacts (NO, NC, NO NC, HC HC, NO NO, NC NC) for automated pump switching and process alarms.",
    "features": [
      "Rugged SS304 / SS316 construction",
      "SS316 / Monel — TIG Welding",
      "Protection IP68 (EN837-1)",
      "Magnetic / Inductive Contacts (NO, NC, NO NC, HC HC, NO NO, NC NC)",
      "Dry / Fillable / Filled execution",
      "Dome type viewing window"
    ],
    "generalSpecs": {
      "Dial Size in mm": "100, 150",
      "Range": "-1 to 0, 0 to 1600 Bar",
      "Reference Standard": "EN837-1",
      "Construction": "Open front cylindrical case with snap action bayonet ring, optional solid front",
      "Process Connection": "1/4\" / 1/2\" BSP / NPT and special Threads",
      "Connection Location": "Bottom / Lower Back",
      "Accuracy": "Class 1.0 (1.0% F.S.)",
      "Protection According": "IP68",
      "Execution": "Dry / Fillable / Filled",
      "Electric Contact": "Magnetic / Inductive Contacts, NO, NC, NO NC, HC HC, NO NO, NC NC",
      "Filling Liquids": "Not applicable",
      "Mounting": "Bottom / Lower Back with Dome type window"
    },
    "materialSpecs": {
      "Pressure Connection": "SS316 / Monel — TIG Welding",
      "Tube": "SS316 / Monel — TIG Welding",
      "Bourdon Tube & Socket": "SS316 / Monel — TIG Welding",
      "Case & Bezel": "SS304 / SS316",
      "Window": "Dome type window, optional laminated / acrylic glass",
      "Dial": "Aluminium, black markings on white background, with polished mirror band",
      "Pointer": "Aluminium, black knife edge, optional micrometre adjustment, others on request",
      "Movement": "Brass and Stainless Steel 304",
      "Socket and Knob": "SS Socket and Plastic Knob"
    },
    "permissibleSpecs": {
      "Ambient Temperature": "-25 … 60 °C",
      "Medium Temperature": "Max. 100 °C",
      "Storage Temperature": "-40 … 60 °C",
      "Temperature Effect": "Max. 0.3% / 10 K"
    },
    "slug": "electric-contact-pressure-gauge.html"
  },
  {
    "id": "digital",
    "page": "Brochure P.08",
    "category": "digital",
    "categoryLabel": "Digital & Contact",
    "type": "digital",
    "image": "images/image copy 7.png",
    "gallery": [
      "images/image copy 7.png",
      "images/image copy 9.png"
    ],
    "name": "Digital Pressure Gauge",
    "accuracy": "±0.1 / 0.25 / 0.5 / 1.0% F.S.",
    "dials": "80 mm (4/5-Digit LCD)",
    "protection": "IP65 / IP67",
    "summary": "High-precision piezoresistive pressure gauge featuring a large 4/5-digit backlit LCD, instant multi-unit conversion (Bar, PSI, MPa, kg/cm²), Zero, Peak Hold, and Min/Max logging.",
    "features": [
      "High-precision digital pressure measurement",
      "Large backlit LCD display for clear visibility",
      "Stainless Steel SS304 / SS316 wetted parts",
      "IP65 / IP67 dust and water protection",
      "Multiple pressure units (Bar, PSI, MPa, kg/cm²)",
      "Zero, Peak Hold, and Min/Max functions",
      "Over-pressure protection up to 150% F.S."
    ],
    "generalSpecs": {
      "Dial Size in mm": "80 mm",
      "Range": "-1 to 0, 0-1 to 0-1600 Bar",
      "Construction": "4/5-digit Backlit LCD Display, high-precision piezoresistive pressure sensor, tough polycarbonate viewing window, compact & maintenance-free design for harsh industrial environments",
      "Process Connection": "1/4\", 3/8\", 1/2\" BSP / NPT (M), M20x1.5 (M) — Others on request",
      "Connection Location": "Lower",
      "Accuracy": "±0.1 / 0.25 / 0.5 / 1.0% F.S.",
      "Protection According": "IP65 / IP67",
      "Mounting": "Standard Bottom Mounting"
    },
    "materialSpecs": {
      "Pressure Connection": "Stainless Steel 316",
      "Case / Bayonet Ring": "Stainless Steel 304, optional 316L",
      "Window": "Instrument glass (optional laminated glass) / Tough polycarbonate window"
    },
    "permissibleSpecs": null,
    "slug": "digital-pressure-gauge.html"
  },
  {
    "id": "homogenizer",
    "page": "Brochure P.09",
    "category": "diaphragm",
    "categoryLabel": "Diaphragm & Sanitary",
    "type": "homogenizer",
    "image": "images/Homogenizer Gauge.png",
    "name": "Homogenizer Gauge",
    "accuracy": "Class 1.6 (1.6% F.S.)",
    "dials": "100, 150 mm",
    "protection": "IP65",
    "summary": "Heavy-duty sanitary diaphragm-seal homogenizer pressure gauge (EN837-1) with TIG-welded SS316L socket & socket-welded SS304/SS316 case for high-pressure dairy, food, and pharmaceutical homogenizers.",
    "features": [
      "SS316L — TIG Welded Bourdon tube & socket",
      "SS304 / SS316 — Socket welded with Case",
      "Range -1 to 0-1000 Bar (EN837-1)",
      "Ingress Protection IP65",
      "Fillable / Dry Diaphragm execution",
      "Standard or customised seal mounting"
    ],
    "generalSpecs": {
      "Dial Size in mm": "100, 150",
      "Range": "-1 to 0-1000 Bar",
      "Reference Standard": "EN837-1",
      "Construction": "Open front cylindrical case, optional with blow-out disc at the back",
      "Process Connection": "Mounting Flange, Threaded Conn, Direct Connection",
      "Connection Location": "Bottom",
      "Accuracy": "Class 1.6 (1.6% F.S.)",
      "Repeatability": "±1.6%",
      "Protection According": "IP65",
      "Execution": "Fillable / Dry Diaphragm",
      "Mounting": "Bottom with standard seal / customised seal"
    },
    "materialSpecs": {
      "Process Connection": "Stainless Steel 316, optional Stainless Steel 316L",
      "Bourdon Tube & Socket": "SS316L — TIG Welded",
      "Diaphragm": "Stainless Steel 316L",
      "Case & Bezel": "SS304 / SS316 — Socket welded with Case",
      "Window": "Instrument glass, optional laminated safety glass",
      "Dial": "Aluminium, black markings on white background",
      "Pointer": "Aluminium, black, optional micrometre adjustment",
      "Movement": "Stainless Steel 304"
    },
    "permissibleSpecs": null,
    "slug": "homogenizer-gauge.html"
  },
  {
    "id": "mrp",
    "page": "Brochure P.10",
    "category": "industrial",
    "categoryLabel": "Industrial & Master",
    "type": "mrp",
    "image": "images/MRP Pressure Gauge.png",
    "name": "MRP Pressure Gauge",
    "accuracy": "Class 1.0 (1.0% F.S.)",
    "dials": "100, 150, 250 mm",
    "protection": "IP65 / IP66 / IP67",
    "summary": "Socket-and-case welded SS316 industrial gauge fitted with a red Maximum Reading Pointer (MRP) to capture and hold peak pressure surges on hydraulic and pump test rigs.",
    "features": [
      "Rugged stainless steel construction",
      "Socket and case welded",
      "Protection IP65, IP66 and IP67",
      "Usable to full scale",
      "Overload protection 130%",
      "Dry or liquid filled",
      "Optional contacts",
      "Optional external Zero Adjustment and MRP Pointer"
    ],
    "generalSpecs": {
      "Dial Size in mm": "100, 150, 250",
      "Range": "-1 to 0, 0-1 to 0-1600 Bar",
      "Construction": "Open front cylindrical case with snap action bayonet ring with blow-out disc",
      "Process Connection": "1/8\", 1/4\", 3/8\", 1/2\" BSP / NPT (M), M20x1.5 (M) — Others on request",
      "Connection Location": "Lower Back, Bottom",
      "Accuracy": "Class 1.0 (1.0% F.S.)",
      "Protection According": "IP65 / IP66 / IP67",
      "Filling Liquids": "Glycerine",
      "Mounting": "Standard stem, optional panel, bracket, surface or others on request"
    },
    "materialSpecs": {
      "Pressure Connection": "Stainless Steel 316, optional 316L",
      "Tube": "Stainless Steel 316, optional 316L",
      "Pressure / Bayonet Ring": "Stainless Steel 304, optional 316L",
      "Window": "Toughened glass, optional Safety Glass, acrylic glass",
      "Dial": "Aluminium, black markings on white background, others on request",
      "Pointer": "Aluminium, black (optional micrometre adjustment) and MRP red Pointer",
      "Movement": "Stainless Steel"
    },
    "permissibleSpecs": {
      "Ambient Temperature": "-25 … 60 °C",
      "Medium Temperature": "Max. 200 °C (dry), Max. 100 °C (for liquid filled)",
      "Storage Temperature": "-40 … 60 °C",
      "Temperature Effect": "Max. 0.3% / 10 K"
    },
    "slug": "mrp-pressure-gauge.html"
  },
  {
    "id": "bmt-gas",
    "page": "Brochure P.11",
    "category": "specialty",
    "categoryLabel": "Temp & Low Pressure",
    "type": "capillary",
    "image": "images/BMT & Gas Filled Gauge Gas Filled Pressure Gau ge.png",
    "name": "Bimetal Temperature Gauge",
    "accuracy": "± CL 1",
    "dials": "50, 63, 80, 100, 125, 150, 250 mm",
    "protection": "IP65, Hermetically Sealed",
    "summary": "EN 13190 bimetal helix industrial temperature gauge featuring SS304/SS316 TIG-welded stem & case, external zero adjustment, and -100 to 600°C operating range.",
    "features": [
      "Temp. Range -100 to 600°C (EN13190)",
      "Bimetal Helix sensing element",
      "SS304 / SS316 — Stem / Probe TIG welded with Case",
      "IP65 Hermetically Sealed Enclosure (Dry / Fillable)",
      "Bottom / Center Back / Every angle Clamp with External Zero Adjustment",
      "1/4\" / 3/8\" / 1/2\"-BSP / NPT & Special Connections"
    ],
    "generalSpecs": {
      "Dial Size in mm": "50, 63, 80, 100, 125, 150, 250",
      "Temp. Range": "-100 to 600°C",
      "Accuracy": "± CL 1",
      "Standard": "EN13190",
      "Construction": "Open front cylindrical case with snap action bayonet ring, optional solid front",
      "Process Connection": "1/4\" / 3/8\" / 1/2\"-BSP / NPT, Special Connections",
      "Connection Location": "Bottom / Center Back / Every angle Clamp",
      "Ingress Protection": "IP65, Hermetically Sealed Enclosure",
      "Execution": "Dry / Fillable",
      "Mounting": "Bottom / Center Back / Every angle Clamp with External Zero Adjustment"
    },
    "materialSpecs": {
      "Pressure Connection": "Stainless Steel 316",
      "Sensing Element": "Bimetal Helix",
      "Stem and Capillary": "Stainless Steel 316L",
      "Case & Bezel": "SS304 / SS316 — Stem / Probe TIG welded with Case",
      "Window": "Instrument glass, optional laminated Safety Glass, acrylic glass",
      "Dial": "Aluminium, black markings on white GL material, with polished mirror band",
      "Pointer": "Aluminium, black knife edge, optional micrometre adjustment, others on request",
      "Movement": "Brass and Stainless Steel 304",
      "Adapter": "Steel 304"
    },
    "permissibleSpecs": {
      "Ambient Temperature": "-25 … 60 °C",
      "Medium Temperature": "Max. 100 °C",
      "Storage Temperature": "-40 … 60 °C",
      "Temperature Effect": "Max. 0.3% / 10 K"
    },
    "slug": "bmt-bimetal-temperature-gauge.html"
  },
  {
    "id": "gas-filled-temperature",
    "page": "EN 13190",
    "category": "specialty",
    "categoryLabel": "Temp & Low Pressure",
    "type": "capillary",
    "image": "images/GAS FILLED TEMPERATURE GAUGE.png",
    "name": "Gas Filled Temperature Gauge",
    "accuracy": "± CL 1",
    "dials": "63 / 100 / 125 / 150 / 250 mm",
    "protection": "IP65, Hermetically Sealed",
    "summary": "EN 13190 precision gas-filled temperature gauge featuring a Bourdon tube with temperature compensation, SS304/SS316 TIG-welded stem & case, and -100 to 650°C wide thermal range.",
    "features": [
      "Wide temperature measurement range (-100 to 650°C)",
      "Compliant with EN13190 industrial temperature standard",
      "Bourdon tube sensing element with temperature compensation",
      "SS304 / SS316 stem & probe TIG welded with case",
      "IP65 hermetically sealed enclosure (Dry / Fillable)",
      "Bottom / Center Back / Every angle Clamp with External Zero Adjustment"
    ],
    "generalSpecs": {
      "Dial Size": "63 / 100 / 125 / 150 / 250",
      "Temp. Range": "-100 to 650°C",
      "Accuracy": "± CL 1",
      "Standard": "EN13190",
      "Mounting": "Bottom / Center Back / Every angle Clamp with External Zero Adjustment",
      "Process Connection": "1/4\", 3/8\", 1/2\"-BSP / NPT, Option with Anti Vibration spring",
      "Ingress Protection": "IP65, Hermetically Sealed Enclosure",
      "Execution": "Dry / Fillable"
    },
    "materialSpecs": {
      "Sensing Element": "Bourdon Tube with Temperature Compensation",
      "Case & Bezel": "SS304/SS316 — Stem / Probe TIG welded with Case"
    },
    "permissibleSpecs": null,
    "slug": "gas-filled-temperature-gauge.html"
  },
  {
    "id": "electric-contact-temperature",
    "page": "EN 13190",
    "category": "specialty",
    "categoryLabel": "Temp & Low Pressure",
    "type": "capillary",
    "image": "images/Electric Contact Temperature Gauge.jpg",
    "name": "Electric Contact Temperature Gauge",
    "accuracy": "± CL 1",
    "dials": "100, 150 mm",
    "protection": "IP65, Hermetically Sealed",
    "summary": "EN 13190 standard-glass electric contact temperature gauge with temperature-compensated Bourdon tube (H.V.), magnetic/inductive switching contacts, and TIG-welded SS304/SS316 stem & case.",
    "features": [
      "Temp. Range -100 to 650°C (EN13190)",
      "Magnetic / Inductive Contacts (NO, NC, SPST, DPDT, NONC)",
      "Bourdon Tube with Temperature Compensation, H.V",
      "SS304 / SS316 — Stem / Probe TIG welded with Case",
      "IP65 Hermetically Sealed Enclosure (Dry / Fillable)",
      "Bottom / Center Back / Every angle Clamp with External Zero Adjustment"
    ],
    "generalSpecs": {
      "Dial Size": "100 / 150",
      "Temp. Range": "-100 to 650°C",
      "Accuracy": "± CL 1",
      "Standard": "EN13190",
      "Mounting": "Bottom / Center Back / Every angle Clamp with External Zero Adjustment",
      "Process Connection": "1/4\", 3/8\", 1/2\"-BSP / NPT, Option with Anti Vibration spring",
      "Ingress Protection": "IP65, Hermetically Sealed Enclosure",
      "Execution": "Dry / Fillable",
      "Electric Contact": "Magnetic / Inductive Contacts, NO, NC, SPST, DPDT, NONC"
    },
    "materialSpecs": {
      "Sensing Element": "Bourdon Tube with Temperature Compensation, H.V",
      "Case & Bezel": "SS304 / SS316 — Stem / Probe TIG welded with Case",
      "Window": "Standard Glass"
    },
    "permissibleSpecs": null,
    "slug": "electric-contact-temperature-gauge.html"
  },
  {
    "id": "capsule",
    "page": "Brochure P.12",
    "category": "specialty",
    "categoryLabel": "Temp & Low Pressure",
    "type": "dial-ss",
    "image": "images/Capsule Gauge.png",
    "name": "Capsule Gauge",
    "accuracy": "Class 1.6 (1.6% F.S.)",
    "dials": "63, 100, 150 mm",
    "protection": "IP65",
    "summary": "High-sensitivity SS316L capsule-type sensing instrument (EN837-3) engineered for 6 mbar to 600 mbar & compound low-pressure gas and air measurement.",
    "features": [
      "Range 6 mbar to 600 mbar & Compound pressure ranges",
      "Reference Standard EN837-3 (CL 1.6 for SS Internal)",
      "Ingress Protection IP65",
      "Dry / Fillable for Ranges above 100 mbar",
      "SS316L capsule sensing element & socket",
      "SS304 / SS316 steel case & bezel"
    ],
    "generalSpecs": {
      "Dial Size in mm": "63, 100, 150",
      "Range": "6 mbar to 600 mbar & Compound pressure ranges",
      "Reference Standard": "EN837-3",
      "Construction": "Open front cylindrical case, optional with blow-out disc at the back",
      "Process Connection": "1/4\" / 3/8\" / 1/2\" BSP / NPT and special Threads",
      "Connection Location": "Bottom / Lower Back / Center Back",
      "Accuracy": "Class 1.6 (1.6% F.S.)",
      "Protection According": "IP65",
      "Execution": "Dry / Fillable for Ranges above 100 mbar",
      "Mounting": "Bottom / Lower Back / Center Back"
    },
    "materialSpecs": {
      "Process Connection": "SS316L",
      "Bourdon Tube & Socket": "SS316L",
      "Diaphragm": "Stainless Steel 316L, optional PTFE protected",
      "Case & Bezel": "SS304 / SS316 Steel",
      "Window": "Instrument glass, optional laminated safety glass",
      "Dial": "Aluminium, black markings on white background",
      "Pointer": "Aluminium, black, optional micrometre adjustment",
      "Movement": "Stainless Steel 304",
      "Note": "±1.6% / CL 1.6 for SS Internal"
    },
    "permissibleSpecs": null,
    "slug": "capsule-gauge.html"
  },
  {
    "id": "triclover",
    "page": "Brochure P.13",
    "category": "diaphragm",
    "categoryLabel": "Diaphragm & Sanitary",
    "type": "triclover",
    "image": "images/triclover.png",
    "name": "Triclover Gauge",
    "accuracy": "Class 1.0 (1.0% F.S.)",
    "dials": "63 mm",
    "protection": "IP54 / Opt. IP65",
    "summary": "Hygienic 63 mm Tri-Clamp (50/63 flange) diaphragm pressure gauge with crevice-free smooth stainless-steel finish for rapid installation in pharma, biotech, and food lines.",
    "features": [
      "Tri-Clamp connection for quick installation",
      "Available in various pressure ranges",
      "High accuracy and reliable pressure measurement",
      "Smooth surface finish for hygienic applications",
      "Robust construction for industrial use"
    ],
    "generalSpecs": {
      "Dial Size in mm": "63",
      "Range": "-1 to 0, 0-1 to 0-1600 Bar",
      "Construction": "Open front cylindrical case, optional with blow-out disc at the back",
      "Process Connection": "50 / 63 and other sanitary flanges",
      "Connection Location": "Bottom",
      "Accuracy": "Class 1.0 (1.0% F.S.)",
      "Protection According": "IP54, Optional IP65",
      "Mounting": "Standard stem or Triclover"
    },
    "materialSpecs": {
      "Process Connection": "Stainless Steel 316, optional Stainless Steel 316L",
      "Diaphragm": "Stainless Steel 316L, optional PTFE protected",
      "Case / Bayonet Ring": "Stainless Steel 304, optional 316L",
      "Window": "Instrument glass, optional laminated safety glass",
      "Dial": "Aluminium, black markings on white background",
      "Pointer": "Aluminium, black, optional micrometre adjustment",
      "Movement": "Stainless Steel 304",
      "Triclover Flange": "50 / 63 and other sanitary flanges"
    },
    "permissibleSpecs": null,
    "slug": "triclover-gauge.html"
  },
  {
    "id": "magnehelic",
    "page": "Brochure P.14",
    "category": "specialty",
    "categoryLabel": "Temp & Low Pressure",
    "type": "magnehelic",
    "image": "images/Magnehelic Gaugee.png",
    "name": "Magnehelic Gauge",
    "accuracy": "Class 2.0 (±2% Ascending)",
    "dials": "115 mm",
    "protection": "IP54",
    "summary": "Low-friction magnetic-helix differential pressure gauge delivering direct visual readings without external power for cleanrooms, HVAC ducts, filters, and non-corrosive gases.",
    "features": [
      "Measures low differential pressure (0/6 mmWC to 1500 mmWC)",
      "Die Cast Aluminum case & bezel",
      "Silicon Rubber Diaphragm sensing element",
      "Dry execution — direct reading without external power",
      "Accuracy ±2% / CL2 — Ascending",
      "Low-friction movement for stable readings"
    ],
    "generalSpecs": {
      "Dial Size in mm": "115",
      "Range": "0/6 mmwc to 1500 mmwc",
      "Construction": "Open front cylindrical case",
      "Process Connection": "1/8\" BSP",
      "Connection Location": "Side / Back",
      "Accuracy": "Class 2.0 (±2% Ascending)",
      "Protection According": "IP54",
      "Execution": "Dry",
      "Mounting": "Side / Back"
    },
    "materialSpecs": {
      "Process Connection": "Aluminium",
      "Sensing Element": "Silicon Rubber Diaphragm",
      "Case & Bezel": "Die Cast Aluminum",
      "Window": "Instrument glass, optional laminated safety glass",
      "Dial": "Aluminium, black markings on white background",
      "Pointer": "Aluminium, black, optional micrometre adjustment"
    },
    "permissibleSpecs": null,
    "slug": "magnehelic-gauge.html"
  },
  {
    "id": "compact-sealed",
    "page": "Brochure P.15",
    "category": "diaphragm",
    "categoryLabel": "Diaphragm & Sanitary",
    "type": "flanged",
    "image": "images/Compact Sealed Gauge.png",
    "name": "Compact Sealed Gauge & SMS",
    "accuracy": "Class 1.6 (1.6% F.S.)",
    "dials": "100, 150 mm",
    "protection": "IP68",
    "summary": "Fully welded compact diaphragm-seal and SMS pressure gauge engineered for 0/1 bar to 700 bar corrosive or sanitary lines with SS316, Monel, or Hastelloy-C diaphragm sensing element.",
    "features": [
      "Fully welded diaphragm seal construction",
      "Sensing Element: Diaphragm, SS316 / Monel / Hastelloy-C",
      "Ingress Protection IP68",
      "Dry / Filled / Dry but Fillable execution",
      "1/4\" / 1/2\" / 3/8\" BSP (M) / (F) process connections",
      "SS304 / SS316 case & bezel"
    ],
    "generalSpecs": {
      "Dial Size in mm": "100, 150",
      "Range": "0/1 bar to 700 bar",
      "Construction": "Open front cylindrical case, optional with blow-out disc at the back",
      "Process Connection": "1/4\" / 1/2\" / 3/8\" BSP (M) / (F)",
      "Connection Location": "Bottom",
      "Accuracy": "Class 1.6 (1.6% F.S.)",
      "Protection According": "IP68",
      "Execution": "Dry / Filled / Dry but Fillable",
      "Mounting": "Bottom"
    },
    "materialSpecs": {
      "Process Connection": "Stainless Steel 316, optional Stainless Steel 316L, PTFE lined",
      "Sensing Element": "Diaphragm, SS316 / Monel / Hastelloy-C",
      "Case & Bezel": "SS304 / SS316",
      "Window": "Instrument glass, optional laminated safety glass",
      "Dial": "Aluminium, black markings on white background",
      "Pointer": "Aluminium, black, optional micrometre adjustment",
      "Movement": "Stainless Steel 304",
      "Flange": "1/2\" to 4\" NB ANSI B16.5 DIN/BS Flange and other on request"
    },
    "permissibleSpecs": null,
    "slug": "compact-sealed-gauge.html"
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

// Render Unique 14-Series Instrument Pedestal Showcase
const catalogGrid = document.getElementById('catalogGrid');
const productCountPill = document.getElementById('productCountPill');
const filterBtns = document.querySelectorAll('#filterBar .filter-btn');
const categorySelect = document.getElementById('categorySelect');

const CATEGORY_META = {
  all: {
    badge: 'All Series',
    kicker: 'COMPLETE PORTFOLIO',
    title: 'All Engineered Pressure & Temperature Series',
    desc: 'Showing all 14 DULUX™ industrial, sanitary diaphragm, digital, and low-pressure series.'
  },
  industrial: {
    badge: 'Industrial & Master',
    kicker: 'CORE PRESSURE & MASTER SERIES',
    title: 'Industrial, Commercial & Master Test Gauges',
    desc: 'Heavy-duty SS316/Brass Bourdon gauges, Class 0.25 Master Test instruments, and Maximum Reading Pointer (MRP) models.'
  },
  diaphragm: {
    badge: 'Diaphragm & Sanitary',
    kicker: 'CORROSIVE & HYGIENIC PROCESS SERIES',
    title: 'Diaphragm Sealed, Flange, SMS & Triclover Gauges',
    desc: 'PTFE-lined chemical seals, compact flange gauges, Tri-Clamp 50/63, and sanitary Homogenizer unit gauges.'
  },
  digital: {
    badge: 'Digital & Contact',
    kicker: 'ELECTRONIC & SWITCHING SERIES',
    title: 'Digital LCD & Electric Contact Pressure Gauges',
    desc: '4/5-digit backlit ±0.1% digital piezoresistive gauges and adjustable set-point electric contact alarm gauges.'
  },
  specialty: {
    badge: 'Temp & Low Pressure',
    kicker: 'TEMPERATURE, mbar & DIFFERENTIAL SERIES',
    title: 'Bimetal, Gas-Filled, Capsule & Magnehelic Gauges',
    desc: 'Stem & capillary Bimetal/gas gauges, low-pressure mbar/mmWC capsule gauges, and cleanroom Magnehelic differential gauges.'
  }
};

function buildProductCardHtml(p, isWide = false) {
  const num = String(PRODUCTS.indexOf(p) + 1).padStart(2, '0');
  const imgSrc = p.image ? encodeURI(p.image) : '';
  return `
    <article class="dulux-card ${isWide ? 'dulux-card--wide' : ''}" data-category="${p.category}">
      <div class="dulux-card-visual-wrap">
        <div class="dulux-card-telemetry">
          <span class="dulux-index">NO. ${num}</span>
          <span class="dulux-acc-pill">${p.accuracy}</span>
        </div>
        <div class="dulux-pedestal">
          ${imgSrc
            ? `<img src="${imgSrc}" alt="${p.name}" loading="lazy" />`
            : renderGaugeSvg(p.type)}
        </div>
      </div>
      <div class="dulux-card-content">
        ${isWide ? `<div class="dulux-card-telemetry" style="margin-bottom:10px;"><span class="dulux-index">${p.page}</span><span class="dulux-acc-pill">${p.protection}</span></div>` : ''}
        <h3>${p.name}</h3>
        <p class="dulux-card-desc">${p.summary}</p>
        <div class="dulux-spec-chips">
          <div class="dulux-spec-chip">
            <span>Dial Size</span>
            <strong>${p.dials}</strong>
          </div>
          <div class="dulux-spec-chip">
            <span>Protection</span>
            <strong>${p.protection}</strong>
          </div>
        </div>
        <div class="dulux-card-actions">
          <a href="${PRODUCT_SLUGS[p.id] || 'index.html#catalog'}" class="btn-product-details">
            <span>Product Details</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
          <button type="button" class="btn-product-quote" onclick="selectForQuote('${p.name}')">Quote</button>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog(filter = 'all') {
  const safeFilter = CATEGORY_META[filter] ? filter : 'all';
  const meta = CATEGORY_META[safeFilter];

  filterBtns.forEach(b => b.classList.toggle('active', b.dataset.filter === safeFilter));
  if (categorySelect) categorySelect.value = safeFilter;
  document.querySelectorAll('.mega-cat-link').forEach(link => {
    link.classList.toggle('active', link.dataset.filter === safeFilter);
  });

  const catKicker = document.getElementById('activeCategoryKicker');
  const catTitle = document.getElementById('activeCategoryTitle');
  const catDesc = document.getElementById('activeCategoryDesc');
  if (catKicker) catKicker.textContent = meta.kicker;
  if (catTitle) catTitle.textContent = meta.title;
  if (catDesc) catDesc.textContent = meta.desc;

  if (!catalogGrid) return;
  const list = safeFilter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === safeFilter);
  if (productCountPill) {
    productCountPill.textContent = `Showing ${list.length} Instrument${list.length === 1 ? '' : 's'}`;
  }
  catalogGrid.innerHTML = list.map(p => buildProductCardHtml(p, safeFilter === 'all' && p.wide)).join('');
}

function applyCategoryFilter(filter, productId) {
  renderCatalog(filter);
  const onProductsPage = /products\.html/i.test(window.location.pathname);
  if (onProductsPage && window.history && window.history.replaceState) {
    const nextUrl = new URL(window.location.href);
    if (filter && filter !== 'all') {
      nextUrl.searchParams.set('category', filter);
    } else {
      nextUrl.searchParams.delete('category');
    }
    if (productId) {
      nextUrl.searchParams.set('product', productId);
    } else {
      nextUrl.searchParams.delete('product');
    }
    window.history.replaceState({}, '', nextUrl.toString());
  }
  if (productId && typeof window.openSpecModal === 'function') {
    window.openSpecModal(productId);
  }
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    applyCategoryFilter(btn.dataset.filter);
  });
});

if (categorySelect) {
  categorySelect.addEventListener('change', e => {
    applyCategoryFilter(e.target.value);
  });
}

// Product Menu Dropdown (mobile toggle) & Footer category links
const productNavDropdown = document.getElementById('productNavDropdown');
const dropdownTrigger = productNavDropdown ? productNavDropdown.querySelector('.dropdown-trigger') : null;

if (productNavDropdown && dropdownTrigger) {
  dropdownTrigger.addEventListener('click', e => {
    e.preventDefault();
    const nextOpen = productNavDropdown.classList.toggle('open');
    dropdownTrigger.setAttribute('aria-expanded', String(nextOpen));
  });
}

document.querySelectorAll('.site-footer [data-filter]').forEach(el => {
  el.addEventListener('click', () => {
    applyCategoryFilter(el.dataset.filter);
  });
});

// Technical Datasheet / Product Details Modal
const specModal = document.getElementById('specModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

window.openSpecModal = function(id) {
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return;
  const specSource = Object.assign({}, p.generalSpecs || {}, p.materialSpecs || {}, p.permissibleSpecs || {});
  const rows = Object.entries(specSource)
    .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
    .join('');
  const imgSrc = p.image ? encodeURI(p.image) : '';
  modalBody.innerHTML = `
    <div style="display:grid;grid-template-columns:minmax(0,1fr) 170px;gap:20px;align-items:center;margin-bottom:14px;">
      <div>
        <span class="section-eyebrow">${p.page} • DULUX™ PRODUCT DETAILS</span>
        <h2 id="modalTitle" style="font-size:24px;margin-bottom:8px;">${p.name}</h2>
        <p style="color:#475569;margin:0;">${p.summary}</p>
      </div>
      ${imgSrc ? `<div style="background:#f4f8fd;border:1px solid #dce5f2;border-radius:14px;padding:10px;display:flex;align-items:center;justify-content:center;height:148px;"><img src="${imgSrc}" alt="${p.name}" style="max-height:126px;max-width:100%;object-fit:contain;mix-blend-mode:multiply;" /></div>` : ''}
    </div>
    <table class="spec-table">
      <tbody>
        ${rows}
      </tbody>
    </table>
    <div style="display:flex;gap:12px;flex-wrap:wrap;">
      <a href="${PRODUCT_SLUGS[p.id] || 'index.html#catalog'}" class="btn btn-primary btn-lg">
        Full Technical Specs →
      </a>
      <button type="button" class="btn btn-outline-blue btn-lg" onclick="selectForQuote('${p.name}'); closeSpecModal();">
        Request Quote
      </button>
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
    <span class="section-eyebrow">DULUX™ • OFFICIAL CORPORATE DOSSIER</span>
    <h2 id="modalTitle" style="font-size:26px;margin-bottom:8px;">DULUX™</h2>
    <p style="color:#475569;margin-top:0;">Leading Manufacturer and Exporter of Pressure Gauges, Diaphragm Pressure Gauges, Industrial Gauges, and Temperature Instrumentation.</p>
    <table class="spec-table">
      <tbody>
        <tr><th>Nature of Business</th><td>Manufacturer &amp; Exporter</td></tr>
        <tr><th>Legal Status of Firm</th><td>Partnership</td></tr>
        <tr><th>GST Registration Date</th><td>16-06-2018</td></tr>
        <tr><th>GST Number</th><td><code>24ABLFA7996B1Z8</code></td></tr>
        <tr><th>Import Export Code (IEC)</th><td><code>ABLFA7996B</code></td></tr>
        <tr><th>Annual Turnover</th><td>1.5 – 5 Cr INR</td></tr>
        <tr><th>Factory / Regd. Office</th><td>E-15, D K Metro Estate, Nr. Sahyog Hotel, Chhatral GIDC, Chhatral - 382729, Gandhinagar, Gujarat, India</td></tr>
        <tr><th>Email &amp; Office Phone</th><td>aeroinstruments@yahoo.com • +91 7600 070 003 / +91 95586 09669</td></tr>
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

if (modalClose && specModal) {
  modalClose.addEventListener('click', closeSpecModal);
  specModal.addEventListener('click', e => { if (e.target === specModal) closeSpecModal(); });
}

const quoteModal = document.getElementById('quoteModal');
const quoteModalClose = document.getElementById('quoteModalClose');
window.openQuoteModal = function() {
  if (!quoteModal) return;
  quoteModal.classList.add('open');
  quoteModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
};
window.closeQuoteModal = function() {
  if (!quoteModal) return;
  quoteModal.classList.remove('open');
  quoteModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
};
if (quoteModalClose && quoteModal) {
  quoteModalClose.addEventListener('click', closeQuoteModal);
  quoteModal.addEventListener('click', e => { if (e.target === quoteModal) closeQuoteModal(); });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (specModal) closeSpecModal();
    if (quoteModal) closeQuoteModal();
  }
});

window.selectForQuote = function(productName) {
  const select = document.getElementById('rfqProduct');
  if (!select) {
    window.location.href = `contact.html?product=${encodeURIComponent(productName || '')}`;
    return;
  }
  for (const opt of select.options) {
    if (opt.value.toLowerCase().includes(productName.toLowerCase()) || opt.value.toLowerCase().includes(productName.toLowerCase().split(' ')[0])) {
      select.value = opt.value;
      if (opt.value.toLowerCase().includes(productName.toLowerCase())) break;
    }
  }
  document.getElementById('enquiry').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('rfqDial').focus();
};

// Pre-select product on Contact Us page if navigated with ?product=
const contactProductSelect = document.getElementById('contactProduct');
if (contactProductSelect) {
  const preProduct = new URLSearchParams(window.location.search).get('product');
  if (preProduct) {
    for (const opt of contactProductSelect.options) {
      if (opt.value.toLowerCase().includes(preProduct.toLowerCase()) || opt.value.toLowerCase().includes(preProduct.toLowerCase().split(' ')[0])) {
        contactProductSelect.value = opt.value;
        if (opt.value.toLowerCase().includes(preProduct.toLowerCase())) break;
      }
    }
  }
}

// RFQ Form Handler
const rfqForm = document.getElementById('rfqForm');
if (rfqForm) {
  rfqForm.addEventListener('submit', e => {
    e.preventDefault();
    const product = document.getElementById('rfqProduct').value;
    const name = document.getElementById('rfqName').value.trim();
    const feedback = document.getElementById('formFeedback');
    feedback.textContent = `Thank you, ${name}. Your enquiry for ${product} is ready — call +91 7600 070 003 / +91 95586 09669 or email aeroinstruments@yahoo.com for immediate dispatch.`;
    e.target.reset();
  });
}

// Contact Us Page Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const product = document.getElementById('contactProduct').value;
    const name = document.getElementById('contactName').value.trim();
    const feedback = document.getElementById('contactFeedback');
    feedback.textContent = `Thank you, ${name}. Your enquiry for ${product} has been received — call +91 7600 070 003 / +91 95586 09669 or email aeroinstruments@yahoo.com for immediate assistance.`;
    e.target.reset();
  });
}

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
  if (productNavDropdown) {
    productNavDropdown.classList.remove('open');
    if (dropdownTrigger) dropdownTrigger.setAttribute('aria-expanded', 'false');
  }
};
mobileToggle.setAttribute('aria-expanded', 'false');
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (link.classList.contains('dropdown-trigger')) {
      return;
    }
    closeMobileMenu();
  });
});
document.addEventListener('click', event => {
  if (productNavDropdown && productNavDropdown.classList.contains('open') && !productNavDropdown.contains(event.target)) {
    productNavDropdown.classList.remove('open');
    if (dropdownTrigger) dropdownTrigger.setAttribute('aria-expanded', 'false');
  }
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
    protection: 'IP65 / IP68',
    svgType: 'dial-ss',
    image: 'images/industries/industrial gauge.png',
    models: ['industrial', 'master', 'electric-contact']
  },
  {
    id: 'diaphragm-gauges',
    title: 'Diaphragm Pressure Gauges',
    count: '4 Series',
    eyebrow: 'CHEMICAL, FLANGED & SANITARY',
    desc: 'Chemical Sealed, Flange Type Sealed, Schaffer Diaphragm, Compact Sealed Gauge & SMS, Triclover 50/63, and Homogenizer gauges engineered for corrosive or sanitary lines.',
    dials: '63, 100, 150 mm',
    accuracy: 'Class 1.0 / 1.6',
    protection: 'IP54 / IP65 / IP68',
    svgType: 'flanged',
    image: 'images/industries/diagrapharm iamge .png',
    models: ['chemical-sealed', 'flange-type', 'sms-schaffer-diaphragm', 'compact-sealed', 'triclover', 'homogenizer']
  },
  {
    id: 'temperature-gauge',
    title: 'Temperature Gauge',
    count: 'Bimetal, Gas & Contact',
    eyebrow: 'STEM & CAPILLARY SENSING',
    desc: 'EN 13190 Bimetal, Gas-Filled, and Electric Contact temperature gauges with SS304/SS316 TIG-welded stems for pipelines, tanks, and process equipment.',
    dials: '50 – 250 mm',
    accuracy: '± CL 1 (EN13190)',
    protection: 'IP65 Hermetically Sealed',
    svgType: 'capillary',
    image: 'images/industries/temprature.png',
    models: ['bmt-gas', 'gas-filled-temperature', 'electric-contact-temperature']
  },
  {
    id: 'low-pressure',
    title: 'Capsule & Magnehelic',
    count: '2 Series',
    eyebrow: 'LOW & DIFFERENTIAL PRESSURE',
    desc: 'High-sensitivity Capsule (mbar/mmWC) and Magnehelic differential gauges for cleanrooms, HVAC ducts, and non-corrosive gases.',
    dials: '63, 100, 115, 150 mm',
    accuracy: 'Class 1.6 / 2.0',
    protection: 'IP54 / IP65',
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

// Industries Portrait Carousel + Sector Modal (04 / Serving Diverse Industrial Sectors)
const SECTORS = [
  {
    num: '01',
    code: 'PHARMACEUTICALS & BIOTECH',
    title: 'Pharmaceuticals',
    tag: 'Tri-Clamp & Cleanroom',
    image: 'images/industries/pharmasueticaks.png',
    desc: 'Hygienic Triclover 50/63 gauges with smooth crevice-free surface finish alongside Magnehelic differential gauges for sterile cleanroom pressure cascades.',
    wetted: 'SS 316L Sanitary Polish',
    standard: 'Tri-Clamp 50/63 • CIP/SIP',
    protection: 'IP65 Washdown',
    models: ['triclover', 'magnehelic', 'digital'],
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/></svg>`
  },
  {
    num: '02',
    code: 'FOOD, BEVERAGE & DAIRY',
    title: 'Food & Beverage',
    tag: 'Sanitary Homogenizers',
    image: 'images/industries/dairy.png',
    desc: 'Purpose-built Homogenizer Unit and Triclover diaphragm gauges engineered to withstand intense high-pressure pulsation spikes and daily sanitary washdowns.',
    wetted: 'SS 316L Diaphragm',
    standard: 'Homogenizer & Tri-Clamp',
    protection: '130% Overload • IP65',
    models: ['homogenizer', 'triclover'],
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`
  },
  {
    num: '03',
    code: 'CHEMICAL & PETROCHEMICAL',
    title: 'Chemical',
    tag: 'PTFE & SS 316L Seals',
    image: 'images/industries/chemincallll.png',
    desc: 'Engineered with PTFE-lined diaphragm seals, SS 316L wetted parts, and TIG-welded socket-case joints to resist corrosive acids, solvents, and slurries.',
    wetted: 'SS 316L / Monel / PTFE',
    standard: 'ANSI B16.5 / DIN Flange',
    protection: 'IP65 / IP66 / IP67',
    models: ['chemical-sealed', 'flange-type', 'sms-schaffer-diaphragm', 'compact-sealed', 'industrial'],
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><circle cx="12" cy="12" r="3"/></svg>`
  },
  {
    num: '04',
    code: 'OIL, GAS & POWER PLANTS',
    title: 'Oil, Gas & Power',
    tag: 'Glycerine & Syphon Rated',
    image: 'images/industries/pumps.png',
    desc: 'Glycerine-damped Industrial, MRP, and Electric Contact gauges paired with SS Syphon tubes to eliminate steam thermal shock and hydraulic vibration.',
    wetted: 'SS 316 / Beryllium Copper',
    standard: 'EN 837-1 • 130% Overload',
    protection: 'IP65 / IP67 • Blow-Out Disc',
    models: ['industrial', 'mrp', 'electric-contact', 'bmt-gas', 'gas-filled-temperature', 'electric-contact-temperature'],
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>`
  },
  {
    num: '05',
    code: 'HVAC, WATER & CLEANROOMS',
    title: 'HVAC & Utilities',
    tag: 'mbar / mmWC & Gas Dials',
    image: 'images/industries/hvac.png',
    desc: 'High-sensitivity Capsule (mbar/mmWC) and Magnehelic low-differential gauges plus oil-free Oxygen, Acetylene, Freon, and Ammonia service instruments.',
    wetted: 'SS 316L / Brass Oil-Free',
    standard: 'mbar / mmWC / Gas Scales',
    protection: 'Class 2.0 • IP54 / IP65',
    models: ['capsule', 'magnehelic'],
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`
  },
  {
    num: '06',
    code: 'CALIBRATION & TESTING LABS',
    title: 'Calibration Labs',
    tag: 'Class 0.25 & ±0.1% Digital',
    image: 'images/industries/calibration.png',
    desc: 'Reference-grade Class 0.25 Master Test gauges with mirror-band parallax-free dials and ±0.1% Digital Peak-Hold gauges for QA verification benches.',
    wetted: 'SS 316 / Monel / Jewel Bearing',
    standard: 'Class 0.25 & ±0.1% F.S.',
    protection: '150% F.S. Digital Overload',
    models: ['master', 'digital'],
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`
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
  const track = document.getElementById('sectorShowcase');
  if (!track) return;

  const loopItems = [...SECTORS, ...SECTORS];
  track.innerHTML = loopItems.map(s => `
    <article class="sector-portrait-card" onclick="openSectorModal('${s.num}')" tabindex="0" role="button" aria-label="Explore ${s.title}">
      <img src="${s.image}" alt="${s.title}" loading="lazy" />
      <div class="sector-portrait-overlay"></div>
      <div class="sector-portrait-meta">
        <span class="sector-portrait-icon">${s.icon}</span>
        <h3>${s.title}</h3>
      </div>
    </article>
  `).join('');

  track.querySelectorAll('.sector-portrait-card').forEach((card, idx) => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSectorModal(SECTORS[idx % SECTORS.length].num);
      }
    });
  });

  // Seamless continuous right-to-left auto-scroll
  let isPaused = false;
  let lastTime = 0;
  const speedPxPerSec = 46;

  const stepScroll = now => {
    const halfWidth = track.scrollWidth / 2;
    if (!isPaused && halfWidth > 0 && lastTime) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      track.scrollLeft += speedPxPerSec * dt;
      if (track.scrollLeft >= halfWidth) {
        track.scrollLeft -= halfWidth;
      }
    }
    lastTime = now;
    requestAnimationFrame(stepScroll);
  };

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    requestAnimationFrame(stepScroll);
  }

  track.addEventListener('mouseenter', () => { isPaused = true; });
  track.addEventListener('mouseleave', () => { isPaused = false; lastTime = 0; });
  track.addEventListener('focusin', () => { isPaused = true; });
  track.addEventListener('focusout', () => { isPaused = false; lastTime = 0; });
  track.addEventListener('touchstart', () => { isPaused = true; }, { passive: true });
  track.addEventListener('touchend', () => { isPaused = false; lastTime = 0; }, { passive: true });

  const prevBtn = document.getElementById('sectorPrevBtn');
  const nextBtn = document.getElementById('sectorNextBtn');
  const stepBy = dir => {
    const card = track.querySelector('.sector-portrait-card');
    const step = card ? card.offsetWidth + 16 : 260;
    const halfWidth = track.scrollWidth / 2;
    if (dir < 0 && track.scrollLeft - step <= 0) track.scrollLeft += halfWidth;
    if (dir > 0 && track.scrollLeft + step >= halfWidth * 1.8) track.scrollLeft -= halfWidth;
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };
  if (prevBtn) prevBtn.addEventListener('click', () => stepBy(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepBy(1));
}

// =========================================================
// CINEMATIC DULUX™ PRECISION GAUGE PRELOADER
// =========================================================
function initDuluxPreloader() {
  const preloader = document.getElementById('duluxPreloader');
  if (!preloader) return;

  const root = document.documentElement;
  if (root.classList.contains('preloader-skip')) {
    preloader.remove();
    return;
  }

  const ticksGroup = document.getElementById('preloaderTicks');
  const needleGroup = document.getElementById('preloaderNeedle');
  const barFill = document.getElementById('preloaderBarFill');
  const percentEl = document.getElementById('preloaderPercent');
  const statusEl = document.getElementById('preloaderStatusText');

  // Generate authentic EN 837-1 Dual-Scale Dial:
  // Outer Black Scale: 0 to 10 kg/cm2 (50 subdivisions over 270deg, -135deg to +135deg)
  // Inner Red Scale:   0 to 150 psi   (30 subdivisions over 270deg, -135deg to +135deg)
  const tickEls = [];
  if (ticksGroup) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const frag = document.createDocumentFragment();
    const cx = 180;
    const cy = 180;

    // 51 outer ticks (0..10 in 0.2 increments)
    for (let i = 0; i <= 50; i++) {
      const deg = -135 + (i / 50) * 270;
      const rad = (deg - 90) * (Math.PI / 180);
      const isMajor = i % 10 === 0;
      const isMid = !isMajor && i % 5 === 0;
      const rInner = 118;
      const rOuter = isMajor ? 131 : isMid ? 127 : 124;

      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', (cx + Math.cos(rad) * rInner).toFixed(2));
      line.setAttribute('y1', (cy + Math.sin(rad) * rInner).toFixed(2));
      line.setAttribute('x2', (cx + Math.cos(rad) * rOuter).toFixed(2));
      line.setAttribute('y2', (cy + Math.sin(rad) * rOuter).toFixed(2));
      line.setAttribute('stroke', '#0b1633');
      line.setAttribute('stroke-width', isMajor ? '2.2' : isMid ? '1.6' : '1.05');
      line.setAttribute('stroke-linecap', 'round');
      line.setAttribute('class', 'preloader-tick');
      frag.appendChild(line);
      tickEls.push({ el: line, norm: i / 50 });

      if (isMajor) {
        const val = i / 5; // 0, 2, 4, 6, 8, 10
        const txt = document.createElementNS(svgNS, 'text');
        const rNum = 135;
        txt.setAttribute('x', (cx + Math.cos(rad) * rNum).toFixed(2));
        txt.setAttribute('y', (cy + Math.sin(rad) * rNum + 5).toFixed(2));
        txt.setAttribute('text-anchor', 'middle');
        txt.setAttribute('fill', '#0b1633');
        txt.setAttribute('font-family', 'Space Grotesk, sans-serif');
        txt.setAttribute('font-size', '15');
        txt.setAttribute('font-weight', '700');
        txt.setAttribute('class', 'preloader-tick');
        txt.textContent = String(val);
        frag.appendChild(txt);
        tickEls.push({ el: txt, norm: i / 50 });
      }
    }

    // 31 inner red PSI ticks (0..150 in 5 psi increments)
    for (let j = 0; j <= 30; j++) {
      const deg = -135 + (j / 30) * 270;
      const rad = (deg - 90) * (Math.PI / 180);
      const isMajor = j % 5 === 0;
      const rOuter = 86;
      const rInner = isMajor ? 74 : 79;

      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', (cx + Math.cos(rad) * rInner).toFixed(2));
      line.setAttribute('y1', (cy + Math.sin(rad) * rInner).toFixed(2));
      line.setAttribute('x2', (cx + Math.cos(rad) * rOuter).toFixed(2));
      line.setAttribute('y2', (cy + Math.sin(rad) * rOuter).toFixed(2));
      line.setAttribute('stroke', '#d93829');
      line.setAttribute('stroke-width', isMajor ? '2' : '1.05');
      line.setAttribute('stroke-linecap', 'round');
      line.setAttribute('class', 'preloader-tick');
      frag.appendChild(line);
      tickEls.push({ el: line, norm: j / 30 });

      if (isMajor) {
        const psiVal = j * 5; // 0, 25, 50, 75, 100, 125, 150
        const txt = document.createElementNS(svgNS, 'text');
        const rNum = 62;
        txt.setAttribute('x', (cx + Math.cos(rad) * rNum).toFixed(2));
        txt.setAttribute('y', (cy + Math.sin(rad) * rNum + 4.5).toFixed(2));
        txt.setAttribute('text-anchor', 'middle');
        txt.setAttribute('fill', '#d93829');
        txt.setAttribute('font-family', 'Space Grotesk, sans-serif');
        txt.setAttribute('font-size', '12.5');
        txt.setAttribute('font-weight', '700');
        txt.setAttribute('class', 'preloader-tick');
        txt.textContent = String(psiVal);
        frag.appendChild(txt);
        tickEls.push({ el: txt, norm: j / 30 });
      }
    }

    ticksGroup.appendChild(frag);
  }

  let rafId = null;
  let exitTimer = null;
  let failsafeTimer = null;
  let cleanedUp = false;
  let logoRevealed = false;
  let resourcesReady = document.readyState === 'complete';
  const startTime = performance.now();
  const minSweepDuration = 2400; // Scene 1-2 gauge calibration followed by Scene 3 DULUX logo reveal

  const computeActualReadiness = () => {
    let score = 0;
    if (document.readyState === 'interactive') score += 0.35;
    else if (document.readyState === 'complete') score += 0.6;

    const logoImg = preloader.querySelector('.preloader-logo');
    if (logoImg && logoImg.complete) score += 0.15;

    const heroVideo = document.querySelector('.full-banner-video');
    if (!heroVideo || heroVideo.readyState >= 1) {
      score += 0.15;
    }

    const bodyImgs = Array.from(document.querySelectorAll('main img')).slice(0, 6);
    if (!bodyImgs.length) {
      score += 0.1;
    } else {
      const done = bodyImgs.filter(img => img.complete).length;
      score += 0.1 * (done / bodyImgs.length);
    }

    return Math.min(1, Math.max(0.15, score));
  };

  let displayProgress = 0;

  const cleanup = () => {
    if (cleanedUp) return;
    cleanedUp = true;
    if (rafId) cancelAnimationFrame(rafId);
    if (exitTimer) clearTimeout(exitTimer);
    if (failsafeTimer) clearTimeout(failsafeTimer);
    window.removeEventListener('load', onWindowLoad);
    try {
      sessionStorage.setItem('duluxIntroShown', '1');
    } catch (e) {}
    root.classList.remove('preloader-active');
    root.classList.add('preloader-skip');
    if (preloader.parentNode) {
      preloader.parentNode.removeChild(preloader);
    }
  };

  const finishSequence = () => {
    if (cleanedUp || preloader.classList.contains('is-exiting')) return;
    preloader.classList.add('logo-revealed');
    preloader.classList.add('is-exiting');
    if (barFill) barFill.style.transform = 'scaleX(1)';
    if (percentEl) percentEl.textContent = '100%';
    exitTimer = setTimeout(cleanup, 620);
  };

  const onWindowLoad = () => {
    resourcesReady = true;
  };
  window.addEventListener('load', onWindowLoad, { once: true });

  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  const easeInOutQuart = t => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2);

  const tickFrame = now => {
    if (cleanedUp) return;
    const elapsed = now - startTime;
    const totalT = Math.min(1, elapsed / minSweepDuration);
    const gaugePhaseT = Math.min(1, totalT / 0.62); // First 62% is pure pressure gauge calibration sweep
    const dialDrawT = easeOutCubic(Math.min(1, gaugePhaseT * 1.45));
    const needleT = easeInOutQuart(gaugePhaseT);

    // Real loading progress capped cleanly by current readiness until page finishes
    const realScore = resourcesReady ? 1 : computeActualReadiness();
    const targetProgress = resourcesReady && totalT >= 1
      ? 1
      : Math.min(easeOutCubic(totalT) * 0.94 + (realScore * 0.06), realScore * 0.98 + 0.02);

    displayProgress += (targetProgress - displayProgress) * 0.18;
    if (resourcesReady && totalT >= 1 && displayProgress > 0.985) {
      displayProgress = 1;
    }

    // Light up EN 837-1 scale ticks & numerals progressively around the dial
    for (let i = 0; i < tickEls.length; i++) {
      if (tickEls[i].norm <= dialDrawT + 0.02) {
        tickEls[i].el.classList.add('lit');
      }
    }

    // Smooth precision Bourdon needle sweep (-135deg zero pin -> +105deg pressure calibration check -> rest)
    const sweepAngle = -135 + needleT * 240;
    const settleRipple = gaugePhaseT > 0.78 ? Math.sin(((gaugePhaseT - 0.78) / 0.22) * Math.PI) * 3.5 : 0;
    const angle = sweepAngle - settleRipple;
    if (needleGroup) {
      needleGroup.setAttribute('transform', `rotate(${angle.toFixed(2)} 180 180)`);
    }

    // Scene 3: After the pressure gauge calibration sweep finishes, reveal the original DULUX™ logo cleanly in the gauge frame
    if (!logoRevealed && totalT >= 0.64) {
      logoRevealed = true;
      preloader.classList.add('logo-revealed');
      if (statusEl) statusEl.textContent = 'DULUX™ PRECISION METROLOGY';
    }

    // Scene 4: Electric-blue progress line + numeric readout
    const clampedPct = Math.min(100, Math.max(0, Math.round(displayProgress * 100)));
    if (barFill) {
      barFill.style.transform = `scaleX(${Math.min(1, displayProgress).toFixed(4)})`;
    }
    if (percentEl) {
      percentEl.textContent = `${clampedPct}%`;
    }

    if (resourcesReady && totalT >= 1 && displayProgress >= 0.995) {
      finishSequence();
      return;
    }

    rafId = requestAnimationFrame(tickFrame);
  };

  rafId = requestAnimationFrame(tickFrame);

  // Failsafe so slow external resources never block site access
  failsafeTimer = setTimeout(() => {
    resourcesReady = true;
    finishSequence();
  }, 5200);
}

// Initialize preloader first at t=0
initDuluxPreloader();
initRangeExplorer();
initSectorGrid();
renderCatalog('all');
