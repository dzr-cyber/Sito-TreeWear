/* =========================================================
   TREEWEAR — CATALOGO PRODOTTI DINAMICO (62 ARTICOLI SOSTENIBILI)
   Nota: Le immagini sono salvate in img/ e possono essere
   sostituite liberamente mantenendo i rispettivi path.
   ========================================================= */
const PRODUCTS = [
  {
    id: 1,
    name: "Overshirt Foresta GOTS",
    category: "Giacche",
    gender: "Uomo",
    price: 89.00,
    rating: 4.9,
    reviews: 64,
    material: "100% Cotone Organico Twill 340g",
    waterSaved: "3.400 L",
    co2Saved: 6.2,
    ecoBadge: "Cotone GOTS",
    sizes: ["S", "M", "L", "XL"],
    outOfStockSizes: [],
    images: ["img/prodotti/p1-1.jpg", "img/prodotti/p1-2.jpg", "img/prodotti/p1-3.jpg"],
    description: "Overshirt strutturata in twill di cotone biologico spazzolato verde foresta. Bottoni in noce di corozo naturale e doppie tasche utility sul petto.",
    specs: [
      "Tessuto 100% cotone biologico certificato GOTS (340 GSM)",
      "Bottoni biodegradabili in corozo dell'Ecuador",
      "Tintura a basso impatto idrico senza metalli pesanti",
      "Vestibilità regolare ideale per layering"
    ]
  },
  {
    id: 2,
    name: "Hoodie Canapa Botanical",
    category: "Felpe",
    gender: "Unisex",
    price: 79.00,
    rating: 5.0,
    reviews: 91,
    material: "55% Canapa Europea, 45% Cotone Bio",
    waterSaved: "4.100 L",
    co2Saved: 7.4,
    ecoBadge: "Canapa & Cotone",
    sizes: ["XS", "S", "M", "L", "XL"],
    outOfStockSizes: ["XS"],
    images: ["img/prodotti/p2-1.jpg", "img/prodotti/p2-2.jpg", "img/prodotti/p2-3.jpg"],
    description: "Felpa con cappuccio heavyweight verde salvia con ricamo botanico tono su tono sul petto. Morbida, termoregolatrice e naturalmente antibatterica.",
    specs: [
      "Mischia heavyweight 460 GSM canapa europea e cotone bio",
      "Ricamo botanico realizzato con filati in viscosa certificata FSC",
      "Cappuccio doppio strato senza cordini in plastica",
      "Taglio boxy contemporaneo unisex"
    ]
  },
  {
    id: 3,
    name: "Field Jacket Terracotta",
    category: "Giacche",
    gender: "Uomo",
    price: 129.00,
    rating: 4.9,
    reviews: 38,
    material: "70% Lana Rigenerata, 30% Cotone Bio",
    waterSaved: "5.200 L",
    co2Saved: 9.8,
    ecoBadge: "Lana Rigenerata",
    sizes: ["M", "L", "XL"],
    outOfStockSizes: [],
    images: ["img/prodotti/p3-1.jpg", "img/prodotti/p3-2.jpg", "img/prodotti/p3-3.jpg"],
    description: "Giacca utility quattro tasche dal taglio sartoriale color terracotta caldo. Realizzata con lana rigenerata a Prato a zero consumo di nuova fibra.",
    specs: [
      "Lana rigenerata certificata GRS filata in Italia",
      "Fodera interna traspirante in cotone organico non tinto",
      "4 tasche frontali con patta e chiusura antivento",
      "Include 2 alberi piantati al momento dell'acquisto"
    ]
  },
  {
    id: 4,
    name: "T-Shirt Sequoia Raw",
    category: "Magliette",
    gender: "Unisex",
    price: 34.00,
    rating: 4.8,
    reviews: 128,
    material: "100% Cotone Organico Pettinato 220g",
    waterSaved: "2.700 L",
    co2Saved: 3.5,
    ecoBadge: "Best Seller",
    sizes: ["XS", "S", "M", "L", "XL"],
    outOfStockSizes: [],
    images: ["img/prodotti/p4-1.jpg", "img/prodotti/p4-2.jpg", "img/prodotti/p4-3.jpg"],
    description: "La t-shirt essenziale TreeWear: girocollo rinforzato a costine, grammatura corposa 220 GSM che non perde forma dopo i lavaggi.",
    specs: [
      "Jersey singolo pettinato 100% cotone biologico",
      "Collo a costine alto 2,5 cm anti-deformazione",
      "Etichetta interna stampata ad acqua (zero prurito)",
      "Pre-lavata per zero restringimento"
    ]
  },
  {
    id: 5,
    name: "Cargo Pants Ardesia",
    category: "Pantaloni",
    gender: "Uomo",
    price: 84.00,
    rating: 4.7,
    reviews: 52,
    material: "100% Cotone Ripstop Organico",
    waterSaved: "3.900 L",
    co2Saved: 6.5,
    ecoBadge: "Ripstop Bio",
    sizes: ["S", "M", "L", "XL"],
    outOfStockSizes: ["XL"],
    images: ["img/prodotti/p5-1.jpg", "img/prodotti/p5-2.jpg", "img/prodotti/p5-3.jpg"],
    description: "Pantaloni cargo ergonomici grigio ardesia con ginocchia preformate, 6 tasche funzionali e fondo regolabile.",
    specs: [
      "Tessuto ripstop antistrappo in cotone organico 290 GSM",
      "Tintura minerale naturale effetto leggermente vissuto",
      "Vita elasticizzata sul retro con passanti per cintura",
      "Cerniera YKK Natulon in ottone riciclato"
    ]
  },
  {
    id: 6,
    name: "Polo Linfa Minimal",
    category: "Magliette",
    gender: "Uomo",
    price: 49.00,
    rating: 4.8,
    reviews: 44,
    material: "100% Piquet di Cotone Organico",
    waterSaved: "2.950 L",
    co2Saved: 4.1,
    ecoBadge: "Piquet Bio",
    sizes: ["S", "M", "L", "XL"],
    outOfStockSizes: [],
    images: ["img/prodotti/p6-1.jpg", "img/prodotti/p6-2.jpg", "img/prodotti/p6-3.jpg"],
    description: "Polo in piquet traspirante dal look pulito ed elegante, perfetta sia per l'ufficio che per il tempo libero.",
    specs: [
      "Piquet traspirante 210 GSM certificato OEKO-TEX Standard 100",
      "Chiusura a due bottoni in madreperla recuperata",
      "Spacchetti laterali rinforzati",
      "Produzione etica certificata Fair Wear Foundation"
    ]
  },
  {
    id: 7,
    name: "Felpa Crewneck Muschio",
    category: "Felpe",
    gender: "Unisex",
    price: 68.00,
    rating: 4.9,
    reviews: 73,
    material: "100% Cotone French Terry Bio",
    waterSaved: "3.600 L",
    co2Saved: 5.9,
    ecoBadge: "Carbon Neutral",
    sizes: ["XS", "S", "M", "L", "XL"],
    outOfStockSizes: [],
    images: ["img/prodotti/p7-1.jpg", "img/prodotti/p7-2.jpg", "img/prodotti/p7-3.jpg"],
    description: "Felpa girocollo verde muschio con interno French Terry ultra-morbido non garzato, perfetta in ogni stagione.",
    specs: [
      "100% cotone biologico senza microfibre sintetiche",
      "Polsini e fondo a costine elasticizzate 2x2",
      "Maniche raglan per massima libertà di movimento",
      "Certificazione ClimatePartner"
    ]
  },
  {
    id: 8,
    name: "Giacca Vento Corteccia",
    category: "Giacche",
    gender: "Unisex",
    price: 115.00,
    rating: 4.8,
    reviews: 29,
    material: "100% Nylon Rigenerato ECONYL®",
    waterSaved: "4.500 L",
    co2Saved: 8.6,
    ecoBadge: "ECONYL®",
    sizes: ["S", "M", "L", "XL"],
    outOfStockSizes: [],
    images: ["img/prodotti/p8-1.jpg", "img/prodotti/p8-2.jpg", "img/prodotti/p8-3.jpg"],
    description: "Giacca antivento e antipioggia leggera realizzata recuperando reti da pesca e scarti industriali in nylon.",
    specs: [
      "Nylon rigenerato ECONYL® 100% riciclabile all'infinito",
      "Trattamento idrorepellente ecologico senza PFC/PFAS",
      "Richiudibile nella propria tasca interna",
      "Cappuccio regolabile con visiera protettiva"
    ]
  },
  {
    id: 9,
    name: "T-Shirt Donna Flora Sage",
    category: "Magliette",
    gender: "Donna",
    price: 36.00,
    rating: 4.9,
    reviews: 85,
    material: "70% Bambù Organico, 30% Cotone Bio",
    waterSaved: "3.100 L",
    co2Saved: 4.4,
    ecoBadge: "Fibra di Bambù",
    sizes: ["XS", "S", "M", "L"],
    outOfStockSizes: [],
    images: ["img/prod-9-main.png", "img/prod-9-alt.png"],
    description: "T-shirt donna dal drappeggio setoso in fibra di bambù e cotone organico con illustrazione botanica stampata ad acqua.",
    specs: [
      "Tessuto ultra-morbido e naturalmente termoregolatore",
      "Stampa serigrafica con inchiostri vegetali ad acqua",
      "Taglio leggermente sfiancato con scollo morbido",
      "100% Vegan Approved by PETA"
    ]
  },
  {
    id: 10,
    name: "Pantaloni Lino & Canapa Sabbiati",
    category: "Pantaloni",
    gender: "Donna",
    price: 78.00,
    rating: 4.8,
    reviews: 47,
    material: "60% Lino Europeo, 40% Canapa Bio",
    waterSaved: "4.300 L",
    co2Saved: 6.9,
    ecoBadge: "Lino Europeo",
    sizes: ["XS", "S", "M", "L"],
    outOfStockSizes: ["XS"],
    images: ["img/prod-10-main.png", "img/prod-10-alt.png"],
    description: "Pantaloni wide-leg a vita alta color sabbia naturale, freschi e leggeri, completi di cintura intrecciata coordinata.",
    specs: [
      "Lino coltivato in Europa a basso fabbisogno idrico",
      "Zero microplastiche rilasciate durante il lavaggio",
      "Tasche laterali profonde e pinces frontali",
      "Cintura removibile inclusa"
    ]
  },
  {
    id: 11,
    name: "Cropped Hoodie Aurora Argilla",
    category: "Felpe",
    gender: "Donna",
    price: 64.00,
    rating: 5.0,
    reviews: 61,
    material: "100% Cotone Bio Tinto con Argilla",
    waterSaved: "3.500 L",
    co2Saved: 5.4,
    ecoBadge: "Tinta Botanica",
    sizes: ["XS", "S", "M", "L"],
    outOfStockSizes: [],
    images: ["img/prod-11-main.png", "img/prod-11-alt.png"],
    description: "Felpa cropped donna tonalità rosa argilla ottenuta esclusivamente da pigmenti minerali naturali ed estratti di melograno.",
    specs: [
      "Tintura 100% naturale senza fissativi chimici",
      "Cotone organico 380 GSM spazzolato internamente",
      "Spalle scese per un comfort quotidiano",
      "Ogni capo presenta sfumature uniche"
    ]
  },
  {
    id: 12,
    name: "Tote Bag Reforest Canvas",
    category: "Accessori",
    gender: "Unisex",
    price: 24.00,
    rating: 4.9,
    reviews: 112,
    material: "100% Canvas di Cotone Riciclato 16oz",
    waterSaved: "1.900 L",
    co2Saved: 2.8,
    ecoBadge: "+2 Alberi",
    sizes: ["M"],
    outOfStockSizes: [],
    images: ["img/prod-12-main.png", "img/prod-12-alt.png"],
    description: "Shopper tote bag ultra-resistente da 16 oz con tasca interna imbottita per laptop fino a 15 pollici e chiusura a bottone.",
    specs: [
      "Canvas grezzo spessore 16 oz in cotone riciclato pre-consumo",
      "Scomparto interno dedicato per laptop e borraccia",
      "Manici rinforzati a croce per carichi fino a 18 kg",
      "Finanzia direttamente 2 alberi nelle foreste alpine"
    ]
  },
{
  "id": 13,
  "name": "Overshirt Notte GOTS",
  "category": "Giacche",
  "gender": "Unisex",
  "price": 92.0,
  "rating": 4.8,
  "reviews": 21,
  "material": "100% Cotone Organico Twill 340g",
  "waterSaved": "3.781 L",
  "co2Saved": 7.1,
  "ecoBadge": "Cotone GOTS",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p13-1.jpg",
    "img/prodotti/p13-2.jpg",
    "img/prodotti/p13-3.jpg"
  ],
  "description": "Overshirt strutturata in twill spazzolato, bottoni in corozo e doppie tasche utility sul petto. Colorazione gots.",
  "specs": [
    "Materiale: 100% Cotone Organico Twill 340g",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 14,
  "name": "Overshirt Prugna GOTS",
  "category": "Giacche",
  "gender": "Unisex",
  "price": 92.0,
  "rating": 4.5,
  "reviews": 34,
  "material": "100% Cotone Organico Twill 340g",
  "waterSaved": "3.918 L",
  "co2Saved": 7.8,
  "ecoBadge": "Cotone GOTS",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "S"
  ],
  "images": [
    "img/prodotti/p14-1.jpg",
    "img/prodotti/p14-2.jpg",
    "img/prodotti/p14-3.jpg"
  ],
  "description": "Overshirt strutturata in twill spazzolato, bottoni in corozo e doppie tasche utility sul petto. Colorazione gots.",
  "specs": [
    "Materiale: 100% Cotone Organico Twill 340g",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 15,
  "name": "Giacca Vento Oceano",
  "category": "Giacche",
  "gender": "Unisex",
  "price": 119.0,
  "rating": 4.8,
  "reviews": 47,
  "material": "100% Nylon rigenerato ECONYL",
  "waterSaved": "4.055 L",
  "co2Saved": 3.5,
  "ecoBadge": "Nylon Rigenerato",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "XL"
  ],
  "images": [
    "img/prodotti/p15-1.jpg",
    "img/prodotti/p15-2.jpg",
    "img/prodotti/p15-3.jpg"
  ],
  "description": "Giacca a vento leggera con cappuccio, cerniera e tasca nascosta: pesa poco e si piega in tasca. Colorazione oceano.",
  "specs": [
    "Materiale: 100% Nylon rigenerato ECONYL",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 16,
  "name": "Giacca Vento Mirtillo",
  "category": "Giacche",
  "gender": "Unisex",
  "price": 119.0,
  "rating": 4.5,
  "reviews": 60,
  "material": "100% Nylon rigenerato ECONYL",
  "waterSaved": "4.192 L",
  "co2Saved": 4.2,
  "ecoBadge": "Nylon Rigenerato",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p16-1.jpg",
    "img/prodotti/p16-2.jpg",
    "img/prodotti/p16-3.jpg"
  ],
  "description": "Giacca a vento leggera con cappuccio, cerniera e tasca nascosta: pesa poco e si piega in tasca. Colorazione mirtillo.",
  "specs": [
    "Materiale: 100% Nylon rigenerato ECONYL",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 17,
  "name": "Hoodie Canapa Cielo",
  "category": "Felpe",
  "gender": "Unisex",
  "price": 79.0,
  "rating": 4.8,
  "reviews": 73,
  "material": "55% Canapa Europea, 45% Cotone Bio",
  "waterSaved": "4.329 L",
  "co2Saved": 4.9,
  "ecoBadge": "Canapa & Cotone",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p17-1.jpg",
    "img/prodotti/p17-2.jpg",
    "img/prodotti/p17-3.jpg"
  ],
  "description": "Felpa con cappuccio e ricamo botanico sul petto, felpata all'interno e morbidissima. Colorazione cielo.",
  "specs": [
    "Materiale: 55% Canapa Europea, 45% Cotone Bio",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 18,
  "name": "Hoodie Canapa Lavanda",
  "category": "Felpe",
  "gender": "Unisex",
  "price": 79.0,
  "rating": 4.5,
  "reviews": 86,
  "material": "55% Canapa Europea, 45% Cotone Bio",
  "waterSaved": "4.466 L",
  "co2Saved": 5.6,
  "ecoBadge": "Canapa & Cotone",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p18-1.jpg",
    "img/prodotti/p18-2.jpg",
    "img/prodotti/p18-3.jpg"
  ],
  "description": "Felpa con cappuccio e ricamo botanico sul petto, felpata all'interno e morbidissima. Colorazione lavanda.",
  "specs": [
    "Materiale: 55% Canapa Europea, 45% Cotone Bio",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 19,
  "name": "Hoodie Canapa Corallo",
  "category": "Felpe",
  "gender": "Unisex",
  "price": 82.0,
  "rating": 4.8,
  "reviews": 19,
  "material": "55% Canapa Europea, 45% Cotone Bio",
  "waterSaved": "2.103 L",
  "co2Saved": 6.3,
  "ecoBadge": "Canapa & Cotone",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p19-1.jpg",
    "img/prodotti/p19-2.jpg",
    "img/prodotti/p19-3.jpg"
  ],
  "description": "Felpa con cappuccio e ricamo botanico sul petto, felpata all'interno e morbidissima. Colorazione corallo.",
  "specs": [
    "Materiale: 55% Canapa Europea, 45% Cotone Bio",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 20,
  "name": "Crewneck Blu Abisso",
  "category": "Felpe",
  "gender": "Unisex",
  "price": 69.0,
  "rating": 4.5,
  "reviews": 32,
  "material": "100% Cotone Bio French Terry",
  "waterSaved": "2.240 L",
  "co2Saved": 7.0,
  "ecoBadge": "French Terry Bio",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "XL"
  ],
  "images": [
    "img/prodotti/p20-1.jpg",
    "img/prodotti/p20-2.jpg",
    "img/prodotti/p20-3.jpg"
  ],
  "description": "Girocollo dal taglio rilassato con piccola foglia ricamata sul petto. Colorazione abisso.",
  "specs": [
    "Materiale: 100% Cotone Bio French Terry",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 21,
  "name": "Crewneck Bordeaux",
  "category": "Felpe",
  "gender": "Unisex",
  "price": 69.0,
  "rating": 4.8,
  "reviews": 45,
  "material": "100% Cotone Bio French Terry",
  "waterSaved": "2.377 L",
  "co2Saved": 7.7,
  "ecoBadge": "French Terry Bio",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "S"
  ],
  "images": [
    "img/prodotti/p21-1.jpg",
    "img/prodotti/p21-2.jpg",
    "img/prodotti/p21-3.jpg"
  ],
  "description": "Girocollo dal taglio rilassato con piccola foglia ricamata sul petto. Colorazione bordeaux.",
  "specs": [
    "Materiale: 100% Cotone Bio French Terry",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 22,
  "name": "Camicia Flanella Salvia",
  "category": "Camicie",
  "gender": "Uomo",
  "price": 59.0,
  "rating": 4.5,
  "reviews": 58,
  "material": "100% Cotone Organico Flanella",
  "waterSaved": "2.514 L",
  "co2Saved": 3.4,
  "ecoBadge": "Cotone Bio",
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p22-1.jpg",
    "img/prodotti/p22-2.jpg",
    "img/prodotti/p22-3.jpg"
  ],
  "description": "Camicia in flanella morbida con taschino e bottoni in corozo, perfetta da indossare aperta sopra una t-shirt.",
  "specs": [
    "Materiale: 100% Cotone Organico Flanella",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 23,
  "name": "Camicia Flanella Indaco",
  "category": "Camicie",
  "gender": "Uomo",
  "price": 59.0,
  "rating": 4.8,
  "reviews": 71,
  "material": "100% Cotone Organico Flanella",
  "waterSaved": "2.651 L",
  "co2Saved": 4.1,
  "ecoBadge": "Cotone Bio",
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p23-1.jpg",
    "img/prodotti/p23-2.jpg",
    "img/prodotti/p23-3.jpg"
  ],
  "description": "Camicia in flanella morbida con taschino e bottoni in corozo, perfetta da indossare aperta sopra una t-shirt. Colorazione indaco.",
  "specs": [
    "Materiale: 100% Cotone Organico Flanella",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 24,
  "name": "Camicia Flanella Prugna",
  "category": "Camicie",
  "gender": "Uomo",
  "price": 59.0,
  "rating": 4.5,
  "reviews": 84,
  "material": "100% Cotone Organico Flanella",
  "waterSaved": "2.788 L",
  "co2Saved": 4.8,
  "ecoBadge": "Cotone Bio",
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p24-1.jpg",
    "img/prodotti/p24-2.jpg",
    "img/prodotti/p24-3.jpg"
  ],
  "description": "Camicia in flanella morbida con taschino e bottoni in corozo, perfetta da indossare aperta sopra una t-shirt. Colorazione prugna.",
  "specs": [
    "Materiale: 100% Cotone Organico Flanella",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 25,
  "name": "Chore Jacket Muschio",
  "category": "Giacche",
  "gender": "Uomo",
  "price": 99.0,
  "rating": 4.8,
  "reviews": 17,
  "material": "100% Cotone Organico Twill",
  "waterSaved": "2.925 L",
  "co2Saved": 5.5,
  "ecoBadge": "Cotone GOTS",
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "XL"
  ],
  "images": [
    "img/prodotti/p25-1.jpg",
    "img/prodotti/p25-2.jpg",
    "img/prodotti/p25-3.jpg"
  ],
  "description": "Chore jacket dal taglio dritto con tasche a toppa: il capo da mezza stagione che va con tutto.",
  "specs": [
    "Materiale: 100% Cotone Organico Twill",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 26,
  "name": "Chore Jacket Petrolio",
  "category": "Giacche",
  "gender": "Uomo",
  "price": 99.0,
  "rating": 4.5,
  "reviews": 30,
  "material": "100% Cotone Organico Twill",
  "waterSaved": "3.062 L",
  "co2Saved": 6.2,
  "ecoBadge": "Cotone GOTS",
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p26-1.jpg",
    "img/prodotti/p26-2.jpg",
    "img/prodotti/p26-3.jpg"
  ],
  "description": "Chore jacket dal taglio dritto con tasche a toppa: il capo da mezza stagione che va con tutto. Colorazione petrolio.",
  "specs": [
    "Materiale: 100% Cotone Organico Twill",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 27,
  "name": "Chore Jacket Bordeaux",
  "category": "Giacche",
  "gender": "Uomo",
  "price": 99.0,
  "rating": 4.8,
  "reviews": 43,
  "material": "100% Cotone Organico Twill",
  "waterSaved": "3.199 L",
  "co2Saved": 6.9,
  "ecoBadge": "Cotone GOTS",
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p27-1.jpg",
    "img/prodotti/p27-2.jpg",
    "img/prodotti/p27-3.jpg"
  ],
  "description": "Chore jacket dal taglio dritto con tasche a toppa: il capo da mezza stagione che va con tutto. Colorazione bordeaux.",
  "specs": [
    "Materiale: 100% Cotone Organico Twill",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 28,
  "name": "Polo Linfa Cielo",
  "category": "Magliette",
  "gender": "Uomo",
  "price": 49.0,
  "rating": 4.5,
  "reviews": 56,
  "material": "100% Cotone Piquet Organico",
  "waterSaved": "3.336 L",
  "co2Saved": 7.6,
  "ecoBadge": "Piquet Organico",
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "S"
  ],
  "images": [
    "img/prodotti/p28-1.jpg",
    "img/prodotti/p28-2.jpg",
    "img/prodotti/p28-3.jpg"
  ],
  "description": "Polo in piquet fresco e leggero, colletto morbido e vestibilità regolare. Colorazione cielo.",
  "specs": [
    "Materiale: 100% Cotone Piquet Organico",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 29,
  "name": "Polo Linfa Lavanda",
  "category": "Magliette",
  "gender": "Uomo",
  "price": 49.0,
  "rating": 4.8,
  "reviews": 69,
  "material": "100% Cotone Piquet Organico",
  "waterSaved": "3.473 L",
  "co2Saved": 3.3,
  "ecoBadge": "Piquet Organico",
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p29-1.jpg",
    "img/prodotti/p29-2.jpg",
    "img/prodotti/p29-3.jpg"
  ],
  "description": "Polo in piquet fresco e leggero, colletto morbido e vestibilità regolare. Colorazione lavanda.",
  "specs": [
    "Materiale: 100% Cotone Piquet Organico",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 30,
  "name": "Chino Muschio",
  "category": "Pantaloni",
  "gender": "Uomo",
  "price": 74.0,
  "rating": 4.5,
  "reviews": 82,
  "material": "98% Cotone Bio, 2% Elastan",
  "waterSaved": "3.610 L",
  "co2Saved": 4.0,
  "ecoBadge": "Cotone Stretch Bio",
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "XL"
  ],
  "images": [
    "img/prodotti/p30-1.jpg",
    "img/prodotti/p30-2.jpg",
    "img/prodotti/p30-3.jpg"
  ],
  "description": "Chino a vita media con piega e taglio affusolato, tessuto morbido e resistente.",
  "specs": [
    "Materiale: 98% Cotone Bio, 2% Elastan",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 31,
  "name": "Chino Petrolio",
  "category": "Pantaloni",
  "gender": "Uomo",
  "price": 74.0,
  "rating": 4.8,
  "reviews": 15,
  "material": "98% Cotone Bio, 2% Elastan",
  "waterSaved": "3.747 L",
  "co2Saved": 4.7,
  "ecoBadge": "Cotone Stretch Bio",
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p31-1.jpg",
    "img/prodotti/p31-2.jpg",
    "img/prodotti/p31-3.jpg"
  ],
  "description": "Chino a vita media con piega e taglio affusolato, tessuto morbido e resistente. Colorazione petrolio.",
  "specs": [
    "Materiale: 98% Cotone Bio, 2% Elastan",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 32,
  "name": "Chino Bordeaux",
  "category": "Pantaloni",
  "gender": "Uomo",
  "price": 74.0,
  "rating": 4.5,
  "reviews": 28,
  "material": "98% Cotone Bio, 2% Elastan",
  "waterSaved": "3.884 L",
  "co2Saved": 5.4,
  "ecoBadge": "Cotone Stretch Bio",
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p32-1.jpg",
    "img/prodotti/p32-2.jpg",
    "img/prodotti/p32-3.jpg"
  ],
  "description": "Chino a vita media con piega e taglio affusolato, tessuto morbido e resistente. Colorazione bordeaux.",
  "specs": [
    "Materiale: 98% Cotone Bio, 2% Elastan",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 33,
  "name": "Field Jacket Cammello Heritage",
  "category": "Giacche",
  "gender": "Uomo",
  "price": 139.0,
  "rating": 4.8,
  "reviews": 41,
  "material": "70% Lana Riciclata, 30% Poliammide",
  "waterSaved": "4.021 L",
  "co2Saved": 6.1,
  "ecoBadge": "Lana Riciclata",
  "sizes": [
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p33-1.jpg",
    "img/prodotti/p33-2.jpg",
    "img/prodotti/p33-3.jpg"
  ],
  "description": "Field jacket in lana riciclata con quattro tasche e bottoni in noce di corozo.",
  "specs": [
    "Materiale: 70% Lana Riciclata, 30% Poliammide",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 34,
  "name": "Overshirt Foresta Donna",
  "category": "Giacche",
  "gender": "Donna",
  "price": 92.0,
  "rating": 4.5,
  "reviews": 54,
  "material": "100% Cotone Organico Twill 340g",
  "waterSaved": "4.158 L",
  "co2Saved": 6.8,
  "ecoBadge": "Cotone GOTS",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p34-1.jpg",
    "img/prodotti/p34-2.jpg",
    "img/prodotti/p34-3.jpg"
  ],
  "description": "Overshirt strutturata in twill spazzolato, bottoni in corozo e doppie tasche utility sul petto.",
  "specs": [
    "Materiale: 100% Cotone Organico Twill 340g",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 35,
  "name": "Overshirt Notte Donna",
  "category": "Giacche",
  "gender": "Donna",
  "price": 92.0,
  "rating": 4.8,
  "reviews": 67,
  "material": "100% Cotone Organico Twill 340g",
  "waterSaved": "4.295 L",
  "co2Saved": 7.5,
  "ecoBadge": "Cotone GOTS",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "XL"
  ],
  "images": [
    "img/prodotti/p35-1.jpg",
    "img/prodotti/p35-2.jpg",
    "img/prodotti/p35-3.jpg"
  ],
  "description": "Overshirt strutturata in twill spazzolato, bottoni in corozo e doppie tasche utility sul petto. Colorazione notte.",
  "specs": [
    "Materiale: 100% Cotone Organico Twill 340g",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 36,
  "name": "Giacca Vento Salvia Donna",
  "category": "Giacche",
  "gender": "Donna",
  "price": 119.0,
  "rating": 4.5,
  "reviews": 80,
  "material": "100% Nylon rigenerato ECONYL",
  "waterSaved": "4.432 L",
  "co2Saved": 3.2,
  "ecoBadge": "Nylon Rigenerato",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p36-1.jpg",
    "img/prodotti/p36-2.jpg",
    "img/prodotti/p36-3.jpg"
  ],
  "description": "Giacca a vento leggera con cappuccio, cerniera e tasca nascosta: pesa poco e si piega in tasca.",
  "specs": [
    "Materiale: 100% Nylon rigenerato ECONYL",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 37,
  "name": "Giacca Vento Oceano Donna",
  "category": "Giacche",
  "gender": "Donna",
  "price": 119.0,
  "rating": 4.8,
  "reviews": 13,
  "material": "100% Nylon rigenerato ECONYL",
  "waterSaved": "2.069 L",
  "co2Saved": 3.9,
  "ecoBadge": "Nylon Rigenerato",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p37-1.jpg",
    "img/prodotti/p37-2.jpg",
    "img/prodotti/p37-3.jpg"
  ],
  "description": "Giacca a vento leggera con cappuccio, cerniera e tasca nascosta: pesa poco e si piega in tasca. Colorazione oceano.",
  "specs": [
    "Materiale: 100% Nylon rigenerato ECONYL",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 38,
  "name": "Hoodie Canapa Salvia Donna",
  "category": "Felpe",
  "gender": "Donna",
  "price": 79.0,
  "rating": 4.5,
  "reviews": 26,
  "material": "55% Canapa Europea, 45% Cotone Bio",
  "waterSaved": "2.206 L",
  "co2Saved": 4.6,
  "ecoBadge": "Canapa & Cotone",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p38-1.jpg",
    "img/prodotti/p38-2.jpg",
    "img/prodotti/p38-3.jpg"
  ],
  "description": "Felpa con cappuccio e ricamo botanico sul petto, felpata all'interno e morbidissima.",
  "specs": [
    "Materiale: 55% Canapa Europea, 45% Cotone Bio",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 39,
  "name": "Hoodie Canapa Lavanda Donna",
  "category": "Felpe",
  "gender": "Donna",
  "price": 79.0,
  "rating": 4.8,
  "reviews": 39,
  "material": "55% Canapa Europea, 45% Cotone Bio",
  "waterSaved": "2.343 L",
  "co2Saved": 5.3,
  "ecoBadge": "Canapa & Cotone",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p39-1.jpg",
    "img/prodotti/p39-2.jpg",
    "img/prodotti/p39-3.jpg"
  ],
  "description": "Felpa con cappuccio e ricamo botanico sul petto, felpata all'interno e morbidissima. Colorazione lavanda.",
  "specs": [
    "Materiale: 55% Canapa Europea, 45% Cotone Bio",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 40,
  "name": "Hoodie Canapa Corallo Donna",
  "category": "Felpe",
  "gender": "Donna",
  "price": 82.0,
  "rating": 4.5,
  "reviews": 52,
  "material": "55% Canapa Europea, 45% Cotone Bio",
  "waterSaved": "2.480 L",
  "co2Saved": 6.0,
  "ecoBadge": "Canapa & Cotone",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "XL"
  ],
  "images": [
    "img/prodotti/p40-1.jpg",
    "img/prodotti/p40-2.jpg",
    "img/prodotti/p40-3.jpg"
  ],
  "description": "Felpa con cappuccio e ricamo botanico sul petto, felpata all'interno e morbidissima. Colorazione corallo.",
  "specs": [
    "Materiale: 55% Canapa Europea, 45% Cotone Bio",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 41,
  "name": "Crewneck Muschio Donna",
  "category": "Felpe",
  "gender": "Donna",
  "price": 69.0,
  "rating": 4.8,
  "reviews": 65,
  "material": "100% Cotone Bio French Terry",
  "waterSaved": "2.617 L",
  "co2Saved": 6.7,
  "ecoBadge": "French Terry Bio",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p41-1.jpg",
    "img/prodotti/p41-2.jpg",
    "img/prodotti/p41-3.jpg"
  ],
  "description": "Girocollo dal taglio rilassato con piccola foglia ricamata sul petto.",
  "specs": [
    "Materiale: 100% Cotone Bio French Terry",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 42,
  "name": "Crewneck Bordeaux Donna",
  "category": "Felpe",
  "gender": "Donna",
  "price": 69.0,
  "rating": 4.5,
  "reviews": 78,
  "material": "100% Cotone Bio French Terry",
  "waterSaved": "2.754 L",
  "co2Saved": 7.4,
  "ecoBadge": "French Terry Bio",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "S"
  ],
  "images": [
    "img/prodotti/p42-1.jpg",
    "img/prodotti/p42-2.jpg",
    "img/prodotti/p42-3.jpg"
  ],
  "description": "Girocollo dal taglio rilassato con piccola foglia ricamata sul petto. Colorazione bordeaux.",
  "specs": [
    "Materiale: 100% Cotone Bio French Terry",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 43,
  "name": "Camicia Flanella Salvia Donna",
  "category": "Camicie",
  "gender": "Donna",
  "price": 59.0,
  "rating": 4.8,
  "reviews": 91,
  "material": "100% Cotone Organico Flanella",
  "waterSaved": "2.891 L",
  "co2Saved": 3.1,
  "ecoBadge": "Cotone Bio",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p43-1.jpg",
    "img/prodotti/p43-2.jpg",
    "img/prodotti/p43-3.jpg"
  ],
  "description": "Camicia in flanella morbida con taschino e bottoni in corozo, perfetta da indossare aperta sopra una t-shirt.",
  "specs": [
    "Materiale: 100% Cotone Organico Flanella",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 44,
  "name": "Camicia Flanella Indaco Donna",
  "category": "Camicie",
  "gender": "Donna",
  "price": 59.0,
  "rating": 4.5,
  "reviews": 24,
  "material": "100% Cotone Organico Flanella",
  "waterSaved": "3.028 L",
  "co2Saved": 3.8,
  "ecoBadge": "Cotone Bio",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p44-1.jpg",
    "img/prodotti/p44-2.jpg",
    "img/prodotti/p44-3.jpg"
  ],
  "description": "Camicia in flanella morbida con taschino e bottoni in corozo, perfetta da indossare aperta sopra una t-shirt. Colorazione indaco.",
  "specs": [
    "Materiale: 100% Cotone Organico Flanella",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 45,
  "name": "Camicia Flanella Prugna Donna",
  "category": "Camicie",
  "gender": "Donna",
  "price": 59.0,
  "rating": 4.8,
  "reviews": 37,
  "material": "100% Cotone Organico Flanella",
  "waterSaved": "3.165 L",
  "co2Saved": 4.5,
  "ecoBadge": "Cotone Bio",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "XL"
  ],
  "images": [
    "img/prodotti/p45-1.jpg",
    "img/prodotti/p45-2.jpg",
    "img/prodotti/p45-3.jpg"
  ],
  "description": "Camicia in flanella morbida con taschino e bottoni in corozo, perfetta da indossare aperta sopra una t-shirt. Colorazione prugna.",
  "specs": [
    "Materiale: 100% Cotone Organico Flanella",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 46,
  "name": "Chore Jacket Muschio Donna",
  "category": "Giacche",
  "gender": "Donna",
  "price": 99.0,
  "rating": 4.5,
  "reviews": 50,
  "material": "100% Cotone Organico Twill",
  "waterSaved": "3.302 L",
  "co2Saved": 5.2,
  "ecoBadge": "Cotone GOTS",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p46-1.jpg",
    "img/prodotti/p46-2.jpg",
    "img/prodotti/p46-3.jpg"
  ],
  "description": "Chore jacket dal taglio dritto con tasche a toppa: il capo da mezza stagione che va con tutto.",
  "specs": [
    "Materiale: 100% Cotone Organico Twill",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 47,
  "name": "Chore Jacket Petrolio Donna",
  "category": "Giacche",
  "gender": "Donna",
  "price": 99.0,
  "rating": 4.8,
  "reviews": 63,
  "material": "100% Cotone Organico Twill",
  "waterSaved": "3.439 L",
  "co2Saved": 5.9,
  "ecoBadge": "Cotone GOTS",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p47-1.jpg",
    "img/prodotti/p47-2.jpg",
    "img/prodotti/p47-3.jpg"
  ],
  "description": "Chore jacket dal taglio dritto con tasche a toppa: il capo da mezza stagione che va con tutto. Colorazione petrolio.",
  "specs": [
    "Materiale: 100% Cotone Organico Twill",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 48,
  "name": "Polo Linfa Cielo Donna",
  "category": "Magliette",
  "gender": "Donna",
  "price": 49.0,
  "rating": 4.5,
  "reviews": 76,
  "material": "100% Cotone Piquet Organico",
  "waterSaved": "3.576 L",
  "co2Saved": 6.6,
  "ecoBadge": "Piquet Organico",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p48-1.jpg",
    "img/prodotti/p48-2.jpg",
    "img/prodotti/p48-3.jpg"
  ],
  "description": "Polo in piquet fresco e leggero, colletto morbido e vestibilità regolare. Colorazione cielo.",
  "specs": [
    "Materiale: 100% Cotone Piquet Organico",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 49,
  "name": "Polo Linfa Lavanda Donna",
  "category": "Magliette",
  "gender": "Donna",
  "price": 49.0,
  "rating": 4.8,
  "reviews": 89,
  "material": "100% Cotone Piquet Organico",
  "waterSaved": "3.713 L",
  "co2Saved": 7.3,
  "ecoBadge": "Piquet Organico",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "S"
  ],
  "images": [
    "img/prodotti/p49-1.jpg",
    "img/prodotti/p49-2.jpg",
    "img/prodotti/p49-3.jpg"
  ],
  "description": "Polo in piquet fresco e leggero, colletto morbido e vestibilità regolare. Colorazione lavanda.",
  "specs": [
    "Materiale: 100% Cotone Piquet Organico",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 50,
  "name": "Chino Muschio Donna",
  "category": "Pantaloni",
  "gender": "Donna",
  "price": 74.0,
  "rating": 4.5,
  "reviews": 22,
  "material": "98% Cotone Bio, 2% Elastan",
  "waterSaved": "3.850 L",
  "co2Saved": 3.0,
  "ecoBadge": "Cotone Stretch Bio",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [
    "XL"
  ],
  "images": [
    "img/prodotti/p50-1.jpg",
    "img/prodotti/p50-2.jpg",
    "img/prodotti/p50-3.jpg"
  ],
  "description": "Chino a vita media con piega e taglio affusolato, tessuto morbido e resistente.",
  "specs": [
    "Materiale: 98% Cotone Bio, 2% Elastan",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 51,
  "name": "Chino Bordeaux Donna",
  "category": "Pantaloni",
  "gender": "Donna",
  "price": 74.0,
  "rating": 4.8,
  "reviews": 35,
  "material": "98% Cotone Bio, 2% Elastan",
  "waterSaved": "3.987 L",
  "co2Saved": 3.7,
  "ecoBadge": "Cotone Stretch Bio",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p51-1.jpg",
    "img/prodotti/p51-2.jpg",
    "img/prodotti/p51-3.jpg"
  ],
  "description": "Chino a vita media con piega e taglio affusolato, tessuto morbido e resistente. Colorazione bordeaux.",
  "specs": [
    "Materiale: 98% Cotone Bio, 2% Elastan",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 52,
  "name": "Field Jacket Cammello Donna",
  "category": "Giacche",
  "gender": "Donna",
  "price": 139.0,
  "rating": 4.5,
  "reviews": 48,
  "material": "70% Lana Riciclata, 30% Poliammide",
  "waterSaved": "4.124 L",
  "co2Saved": 4.4,
  "ecoBadge": "Lana Riciclata",
  "sizes": [
    "XS",
    "S",
    "M",
    "L",
    "XL"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p52-1.jpg",
    "img/prodotti/p52-2.jpg",
    "img/prodotti/p52-3.jpg"
  ],
  "description": "Field jacket in lana riciclata con quattro tasche e bottoni in noce di corozo.",
  "specs": [
    "Materiale: 70% Lana Riciclata, 30% Poliammide",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 53,
  "name": "Beanie Lana Riciclata",
  "category": "Accessori",
  "gender": "Unisex",
  "price": 24.0,
  "rating": 4.8,
  "reviews": 61,
  "material": "100% Lana Riciclata",
  "waterSaved": "4.261 L",
  "co2Saved": 5.1,
  "ecoBadge": "Lana Riciclata",
  "sizes": [
    "Unica"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p53-1.svg",
    "img/prodotti/p53-2.svg"
  ],
  "description": "Berretto a coste in lana riciclata, caldo e morbido, con risvolto doppio.",
  "specs": [
    "Materiale: 100% Lana Riciclata",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 54,
  "name": "Cappellino Canapa & Cotone",
  "category": "Accessori",
  "gender": "Unisex",
  "price": 29.0,
  "rating": 4.5,
  "reviews": 74,
  "material": "60% Canapa, 40% Cotone Bio",
  "waterSaved": "4.398 L",
  "co2Saved": 5.8,
  "ecoBadge": "Canapa & Cotone",
  "sizes": [
    "Unica"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p54-1.svg",
    "img/prodotti/p54-2.svg"
  ],
  "description": "Cappellino a sei pannelli con chiusura regolabile in metallo riciclato.",
  "specs": [
    "Materiale: 60% Canapa, 40% Cotone Bio",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 55,
  "name": "Calze Cotone Bio (set da 3)",
  "category": "Accessori",
  "gender": "Unisex",
  "price": 18.0,
  "rating": 4.8,
  "reviews": 87,
  "material": "80% Cotone Bio, 18% Poliammide, 2% Elastan",
  "waterSaved": "2.035 L",
  "co2Saved": 6.5,
  "ecoBadge": "Cotone Bio",
  "sizes": [
    "Unica"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p55-1.svg",
    "img/prodotti/p55-2.svg"
  ],
  "description": "Tre paia di calze in cotone biologico con tallone rinforzato e polsino a coste.",
  "specs": [
    "Materiale: 80% Cotone Bio, 18% Poliammide, 2% Elastan",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 56,
  "name": "Borraccia Inox 500 ml",
  "category": "Accessori",
  "gender": "Unisex",
  "price": 26.0,
  "rating": 4.5,
  "reviews": 20,
  "material": "Acciaio inox 18/8 riciclato",
  "waterSaved": "2.172 L",
  "co2Saved": 7.2,
  "ecoBadge": "Acciaio Riciclato",
  "sizes": [
    "Unica"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p56-1.svg",
    "img/prodotti/p56-2.svg"
  ],
  "description": "Borraccia isolata che mantiene il freddo 24 ore e il caldo 12, senza BPA.",
  "specs": [
    "Materiale: Acciaio inox 18/8 riciclato",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 57,
  "name": "Quaderno Carta Riciclata A5",
  "category": "Accessori",
  "gender": "Unisex",
  "price": 12.0,
  "rating": 4.8,
  "reviews": 33,
  "material": "Carta 100% riciclata FSC",
  "waterSaved": "2.309 L",
  "co2Saved": 7.9,
  "ecoBadge": "Carta Riciclata",
  "sizes": [
    "Unica"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p57-1.svg",
    "img/prodotti/p57-2.svg"
  ],
  "description": "Quaderno A5 con 120 pagine a righe, copertina rigida e elastico di chiusura.",
  "specs": [
    "Materiale: Carta 100% riciclata FSC",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 58,
  "name": "Portafoglio in Sughero",
  "category": "Accessori",
  "gender": "Unisex",
  "price": 39.0,
  "rating": 4.5,
  "reviews": 46,
  "material": "Sughero portoghese, fodera cotone bio",
  "waterSaved": "2.446 L",
  "co2Saved": 3.6,
  "ecoBadge": "Sughero Naturale",
  "sizes": [
    "Unica"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p58-1.svg",
    "img/prodotti/p58-2.svg"
  ],
  "description": "Portafoglio sottile in sughero vegano con sei tasche per carte e banconote.",
  "specs": [
    "Materiale: Sughero portoghese, fodera cotone bio",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 59,
  "name": "Occhiali da Sole Bio-Acetato",
  "category": "Accessori",
  "gender": "Unisex",
  "price": 59.0,
  "rating": 4.8,
  "reviews": 59,
  "material": "Acetato di cellulosa bio, lenti UV400",
  "waterSaved": "2.583 L",
  "co2Saved": 4.3,
  "ecoBadge": "Bio-Acetato",
  "sizes": [
    "Unica"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p59-1.svg",
    "img/prodotti/p59-2.svg"
  ],
  "description": "Occhiali con montatura in bio-acetato e lenti polarizzate UV400.",
  "specs": [
    "Materiale: Acetato di cellulosa bio, lenti UV400",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 60,
  "name": "Cintura Cotone Riciclato",
  "category": "Accessori",
  "gender": "Unisex",
  "price": 32.0,
  "rating": 4.5,
  "reviews": 72,
  "material": "Cotone riciclato intrecciato",
  "waterSaved": "2.720 L",
  "co2Saved": 5.0,
  "ecoBadge": "Cotone Riciclato",
  "sizes": [
    "Unica"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p60-1.svg",
    "img/prodotti/p60-2.svg"
  ],
  "description": "Cintura intrecciata in cotone riciclato con fibbia in metallo, regolabile.",
  "specs": [
    "Materiale: Cotone riciclato intrecciato",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 61,
  "name": "Portachiavi Foglia in Legno",
  "category": "Accessori",
  "gender": "Unisex",
  "price": 9.0,
  "rating": 4.8,
  "reviews": 85,
  "material": "Legno di faggio FSC",
  "waterSaved": "2.857 L",
  "co2Saved": 5.7,
  "ecoBadge": "Legno FSC",
  "sizes": [
    "Unica"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p61-1.svg",
    "img/prodotti/p61-2.svg"
  ],
  "description": "Portachiavi a forma di foglia in legno certificato FSC, inciso al laser.",
  "specs": [
    "Materiale: Legno di faggio FSC",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
},
{
  "id": 62,
  "name": "Carta Regalo «Pianta un Albero»",
  "category": "Accessori",
  "gender": "Unisex",
  "price": 15.0,
  "rating": 4.5,
  "reviews": 18,
  "material": "Carta riciclata con seme incluso",
  "waterSaved": "2.994 L",
  "co2Saved": 6.4,
  "ecoBadge": "Albero Piantato",
  "sizes": [
    "Unica"
  ],
  "outOfStockSizes": [],
  "images": [
    "img/prodotti/p62-1.svg",
    "img/prodotti/p62-2.svg"
  ],
  "description": "Regala un albero: con 15 € pianti un albero certificato e ricevi un certificato digitale.",
  "specs": [
    "Materiale: Carta riciclata con seme incluso",
    "Tinture a basso impatto idrico, senza metalli pesanti",
    "Packaging 100% riciclato e compensazione CO₂ con 1 albero piantato",
    "Lavaggio a 30° per una lunga durata"
  ]
}
];
