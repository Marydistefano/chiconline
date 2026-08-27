// Catalogo Iniziale, Look e Categorie per "chic on-line"
const INITIAL_CATEGORIES = [
  { id: 'tutti', name: 'Tutti i Capi', icon: '✨' },
  { id: 'look_completi', name: 'Outfit & Lookbook', icon: '👗' },
  { id: 'jeans_pantaloni', name: 'Jeans & Pantaloni', icon: '👖' },
  { id: 'gonne_shorts', name: 'Gonne & Shorts', icon: '🩳' },
  { id: 'maglie_top', name: 'Maglie, Top & Bluse', icon: '👚' },
  { id: 'camicie', name: 'Camicie', icon: '👔' },
  { id: 'occasioni_speciali', name: 'Abiti & Party', icon: '💎' },
  { id: 'offerte_flash', name: 'Super Offerte 5€-10€', icon: '🏷️' }
];

const INITIAL_PRODUCTS = [
  {
    id: 'look_1_gonna',
    title: 'Gonna Lunga in Jeans con Spacco & Tasche Cargo',
    category: 'gonne_shorts',
    price: 10.00,
    originalPrice: 19.90,
    badge: 'Trend 2026',
    featured: true,
    description: 'Splendida gonna lunga in denim chiaro lavato con spacco frontale e tasconi laterali cargo. Linea slanciata a vita alta che valorizza la silhouette in qualsiasi momento della giornata.',
    fabric: '100% Denim Cotone Morbido',
    sizes: ['M'],
    colors: ['Denim Chiaro'],
    imagePrimary: 'assets/images/looks/look_1.png',
    imageSecondary: 'assets/images/looks/look_1.png',
    fit: 'Vita alta regular, spacco centrale comodo',
    matchedItems: [
      { name: 'Maglia Rosa Scollo a Barca', price: '5,00 €', size: 'M' }
    ]
  },
  {
    id: 'look_1_maglia',
    title: 'Maglia Rosa Pastello con Scollo a Barca',
    category: 'maglie_top',
    price: 5.00,
    originalPrice: 12.00,
    badge: 'Super Prezzo',
    featured: true,
    description: 'Top a manica corta con elegante scollo a barca che lascia scoperte le spalle (off-shoulder). Tessuto elasticizzato confortevole color rosa confetto.',
    fabric: '95% Cotone Elasticizzato, 5% Elastan',
    sizes: ['M (Elasticizzata)'],
    colors: ['Rosa Pastello'],
    imagePrimary: 'assets/images/looks/look_1.png',
    imageSecondary: 'assets/images/looks/look_1.png',
    fit: 'Aderente ed elasticizzato'
  },
  {
    id: 'look_2_pantalone',
    title: 'Pantalone a Sigaretta Sartoriale Nero',
    category: 'jeans_pantaloni',
    price: 5.00,
    originalPrice: 15.00,
    badge: 'Must Have',
    featured: true,
    description: 'Pantalone elegante a sigaretta con pinces e taglio crop alla caviglia. Perfetto da abbinare sia con sandali aperti che con sneakers o tacchi per l\'ufficio.',
    fabric: 'Tessuto fluido comfort antipiega',
    sizes: ['M'],
    colors: ['Nero Intenso'],
    imagePrimary: 'assets/images/looks/look_2.png',
    imageSecondary: 'assets/images/looks/look_2.png',
    fit: 'Taglio dritto e morbido a sigaretta',
    matchedItems: [
      { name: 'Blusa Smanicata Fantasia Bianco & Nero', price: '5,00 €', size: 'M' }
    ]
  },
  {
    id: 'look_2_blusa',
    title: 'Blusa Smanicata Romantica Fantasia B&W',
    category: 'maglie_top',
    price: 5.00,
    originalPrice: 14.00,
    badge: 'Elegante',
    featured: true,
    description: 'Blusa fluida smanicata con collo a volant arricciato e raffinata fantasia damascata bianca e nera. Leggera e traspirante per look sofisticati.',
    fabric: '100% Chiffon di Poliestere Soft-touch',
    sizes: ['M'],
    colors: ['Fantasia Bianco e Nero'],
    imagePrimary: 'assets/images/looks/look_2.png',
    imageSecondary: 'assets/images/looks/look_2.png',
    fit: 'Fluida e leggera'
  },
  {
    id: 'look_3_jeans',
    title: 'Jeans Wide Leg a Zampa con Banda Laterale',
    category: 'jeans_pantaloni',
    price: 10.00,
    originalPrice: 22.00,
    badge: 'Bestseller',
    featured: true,
    description: 'Jeans dal taglio svasato sotto a gamba larga (palazzo/flare) con dettaglio piping scuro lungo i fianchi che slancia la gamba.',
    fabric: 'Denim stretch comfort',
    sizes: ['S'],
    colors: ['Blue Jeans con Banda Scuro'],
    imagePrimary: 'assets/images/looks/look_3.png',
    imageSecondary: 'assets/images/looks/look_3.png',
    fit: 'Fondo largo, vita media slanciata',
    matchedItems: [
      { name: 'Maglia Nera a Costine con Bottoni', price: '5,00 €', size: 'S' }
    ]
  },
  {
    id: 'look_3_top',
    title: 'Top a Costine Nero con Bottoncini Frontali',
    category: 'maglie_top',
    price: 5.00,
    originalPrice: 12.50,
    badge: 'Essenziale',
    featured: true,
    description: 'Gilet/top smanicato a costine fini in nero carbone con chiusura a bottoncini frontali e scollo a V delicato. Molto versatile per ogni abbinamento.',
    fabric: 'Misto viscosa a costine',
    sizes: ['S'],
    colors: ['Nero'],
    imagePrimary: 'assets/images/looks/look_3.png',
    imageSecondary: 'assets/images/looks/look_3.png',
    fit: 'Aderente con bottoni frontali'
  },
  {
    id: 'look_4_shorts',
    title: 'Pantaloncino Bianco a Vita Alta con Coulisse',
    category: 'gonne_shorts',
    price: 5.00,
    originalPrice: 14.00,
    badge: 'Freschezza Estiva',
    featured: true,
    description: 'Shorts svasati in denim leggero bianco latte con coulisse e pinces frontali. Garantisce massima libertà di movimento e freschezza.',
    fabric: '100% Cotone Drill Bianco',
    sizes: ['L'],
    colors: ['Bianco Latte'],
    imagePrimary: 'assets/images/looks/look_4.png',
    imageSecondary: 'assets/images/looks/look_4.png',
    fit: 'Gamba comoda e svasata',
    matchedItems: [
      { name: 'Camicia a Righe Fucsia & Rosa con Nodo', price: '5,00 €', size: 'L' }
    ]
  },
  {
    id: 'look_4_camicia',
    title: 'Camicia Oversize a Righe Maxi Rosa & Fucsia',
    category: 'camicie',
    price: 5.00,
    originalPrice: 16.00,
    badge: 'Colore & Stile',
    featured: true,
    description: 'Camicia in cotone a righe larghe bicolore rosa bubblegum e bianco, annodabile in vita per un tocco fresco, giovanile e super glam.',
    fabric: '100% Puro Cotone Popeline',
    sizes: ['L (Vestibilità comoda / oversize)'],
    colors: ['Righe Fucsia e Rosa'],
    imagePrimary: 'assets/images/looks/look_4.png',
    imageSecondary: 'assets/images/looks/look_4.png',
    fit: 'Oversize regolabile con nodo'
  }
];

const STORE_CONFIG = {
  name: 'chic on-line',
  tagline: 'Vetrina Lookbook & Abbigliamento Donna',
  phone: '+39 351 451 6189',
  whatsapp: '+393514516189',
  instagram: 'chiconline_boutique',
  email: 'info@chiconline.it',
  address: 'Boutique Showroom & Catalogo Online',
  hours: 'Lun - Sab: 09:30 - 13:00 / 16:00 - 20:00',
  defaultPin: 'ninni'
};
