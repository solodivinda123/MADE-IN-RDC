/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Category, Review, Vendor } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'agroalimentaire',
    name: 'agroalimentaire',
    displayName: 'Agroalimentaire',
    icon: 'Wheat',
    subcategories: [
      'Fruits & Légumes',
      'Produits Céréaliers',
      'Café & Cacao',
      'Épices & Condiments',
      'Produits Laitiers',
      'Viande & Volaille',
      'Poissons & Fruits de Mer',
      'Boissons',
      'Produits Transformés',
      'Produits Bio'
    ],
    description: 'Produits alimentaires locaux transformés en RD Congo, sains et authentiques.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800',
    prompts: {
      main: "Ultra-realistic commercial product photography of fresh organic fruits and vegetables displayed in a premium marketplace catalog, professional studio lighting, clean white background, sharp focus, 8K quality, modern e-commerce product photography, realistic shadows, high-end advertising style.",
      banner: "Panoramic studio banner featuring a curated selection of West African local grocery products: honey jar, plantain flour sack, herbal tea packs, and fruit preserves, neatly styled on a warm wooden table with soft morning lighting, professional e-commerce hero image, high resolution, minimalist aesthetic.",
      categoryCover: "High-end conceptual cover image for Agroalimentaire food industry in RD Congo, rustic woven basket filled with local crops, cereals, and bottled natural juices, surrounded by green tropical leaves, soft professional photography with organic shadows and premium textures, 4K resolution.",
      promo: "Vibrant promotional campaign image featuring traditional glass bottles of deep red hibiscus juice (Bissap) and gold honey, casting colorful shadows on an elegant cream-colored surface, minimalist studio setup, award-winning lighting, social-media ready, commercial-grade advertising style."
    }
  },
  {
    id: 'artisanat',
    name: 'artisanat',
    displayName: 'Artisanat',
    icon: 'Hammer',
    subcategories: [
      'Sculpture',
      'Poterie & Céramique',
      'Vannerie',
      'Bijoux Artisanaux',
      'Décoration Intérieure',
      'Objets d\'Art',
      'Articles en Bois',
      'Articles en Cuir',
      'Tissus Traditionnels',
      'Souvenirs'
    ],
    description: 'Créations uniques réalisées à la main par nos maîtres artisans congolais.',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800',
    prompts: {
      main: "Commercial studio product shot of a hand-woven African decorative basket with intricate black and tan geometric patterns, centered on a clean warm beige background, photorealistic, sharp focus, beautiful natural shadows, professional e-commerce product photography.",
      banner: "Wide banner showing an artisan workshop in Goma with clay pottery, wooden sculptures, and textured fabrics arranged elegantly, warm golden hour ambient light filtering through window, depth of field, high-end catalog style.",
      categoryCover: "Stunning close-up photography of hand-carved mahogany wooden statues and beaded ethnic jewelry on a textured linen surface, modern editorial layout, warm studio lighting, clean shadows, premium craftsmanship.",
      promo: "Marketing display of contemporary artisanal home decor featuring traditional pottery vases and hand-crafted tables, elegant setup, architectural digest magazine style, sophisticated neutral palette, high resolution."
    }
  },
  {
    id: 'beaute',
    name: 'beaute',
    displayName: 'Beauté & Cosmétiques',
    icon: 'Sparkles',
    subcategories: [
      'Soins du Visage',
      'Soins du Corps',
      'Soins Capillaires',
      'Maquillage',
      'Parfums',
      'Huiles Naturelles',
      'Savons Artisanaux',
      'Produits Bio',
      'Produits de Bien-être'
    ],
    description: 'Soins naturels d\'exception formulés à base d\'ingrédients locaux précieux comme le Karité.',
    image: 'https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&q=80&w=800',
    prompts: {
      main: "Luxury commercial cosmetic product photography of a premium glass dropper bottle of organic Neem oil next to a piece of pure raw shea butter, set on a damp smooth river stone with tiny water droplets, clean white background, soft studio lighting, ultra-realistic.",
      banner: "Wide banner showcase of organic beauty products: pure yellow shea butter cream in a wooden jar, natural black soaps, and essential oils, decorated with local green leaves and white flowers, luxury spa catalog aesthetic, serene morning lighting.",
      categoryCover: "High-end editorial visual for natural cosmetics, featuring raw herbal skincare ingredients (shea nuts, coconut husks, aloe vera) next to modern minimalist cosmetic jars, soft professional shadows, high-contrast clean aesthetic.",
      promo: "Sophisticated advertising campaign image for handmade natural herbal soaps stacked elegantly, soft pastel lighting, mist spray texture, clean background, conveying pure hydration, eco-friendly luxury branding, 8K quality."
    }
  },
  {
    id: 'vegetale',
    name: 'vegetale',
    displayName: 'Production Végétale',
    icon: 'Sprout',
    subcategories: [
      'Semences',
      'Plants & Pépinières',
      'Cultures Maraîchères',
      'Cultures Vivrières',
      'Cultures Industrielles',
      'Fertilisants',
      'Produits Phytosanitaires',
      'Serres & Irrigation'
    ],
    description: 'Semences résilientes, intrants bio et solutions durables pour l\'agriculture locale.',
    image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=800',
    prompts: {
      main: "Professional agricultural product photography of a premium eco-friendly paper package of certified organic maize seeds, standing upright next to small green sprouts in rich dark soil, clean studio backdrop, bright natural lighting, 4K quality.",
      banner: "E-commerce banner showing neat rows of young cacao saplings in biodegradable pots inside a modern nursery greenhouse, glowing sunlight ray piercing through, high depth of field, professional agronomy aesthetic.",
      categoryCover: "Creative agricultural showcase of organic plant fertilizers and high-yield crop seeds on a clean rustic workstation, accompanied by green botanical leaves, commercial-grade agricultural catalog cover.",
      promo: "High-impact promotional poster featuring hands carefully sowing premium resilient seed varieties into fresh soil, warm emotional lighting, conveying abundance, sustainable farming, and RDC green initiative."
    }
  },
  {
    id: 'technologie',
    name: 'technologie',
    displayName: 'Technologie & Équipements',
    icon: 'Cpu',
    subcategories: [
      'Électronique',
      'Informatique',
      'Téléphones & Accessoires',
      'Équipements Agricoles',
      'Machines Industrielles',
      'Énergie Solaire',
      'Outils Professionnels',
      'Équipements de Sécurité'
    ],
    description: 'Équipements innovants et kits solaires conçus pour l\'autonomie énergétique et agricole.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800',
    prompts: {
      main: "Industrial product photography of a compact 120W solar farm panel and generator kit with USB outputs, designed for rural homesteads, clean white background, studio catalog lighting, realistic shadows, crisp engineering detail, 8K.",
      banner: "Landscape banner displaying high-tech solar irrigation water pumps operating in a lush green agricultural farm, with spray mist capturing a mini rainbow, bright sunny daylight, professional equipment catalog style.",
      categoryCover: "Premium conceptual visual of sustainable modern machinery: a small-scale mechanical peanut oil press and crop threshing mill, high contrast metallic finish, studio spotlighting, industrial designer catalog look.",
      promo: "Marketing banner for affordable green technology, featuring smart farming sensors and clean solar lights glowing gently in the twilight, modern professional design, eco-future style."
    }
  },
  {
    id: 'mode',
    name: 'mode',
    displayName: 'Vêtements & Mode',
    icon: 'Shirt',
    subcategories: [
      'Mode Homme',
      'Mode Femme',
      'Mode Enfant',
      'Chaussures',
      'Sacs & Maroquinerie',
      'Bijoux & Accessories',
      'Tissus & Wax',
      'Vêtements Traditionnels',
      'Sportswear'
    ],
    description: 'Créations textiles vibrantes alliant tradition africaine et coupes contemporaines.',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=800',
    prompts: {
      main: "Fashion e-commerce product catalog shot of a premium modern blazer jacket tailored from authentic West African colorful woven Kente fabric, hung on a sleek wooden hanger, plain solid grey background, flawless studio lighting, crisp high-end fashion design.",
      banner: "Wide fashion banner showing professional models in sophisticated urban settings wearing contemporary Congolese clothing and wax-print dresses, elegant dynamic poses, soft editorial sunlight, premium catalog look.",
      categoryCover: "Textile catalog layout featuring stacked rolls of hand-dyed Indigo cotton cloths, colorful wax prints, and structured traditional fabrics, neat composition, high texture resolution, studio lighting.",
      promo: "Vibrant luxury campaign for hand-made fashion bags with wax-print detailing and leather handles, arranged on a premium terracotta plinth, bright warm direct shadows, summery high-fashion aesthetic."
    }
  },
  {
    id: 'autres',
    name: 'autres',
    displayName: 'Autres Produits',
    icon: 'Package',
    subcategories: [
      'Fournitures de Bureau',
      'Articles de Maison',
      'Jouets & Jeux',
      'Produits pour Animaux',
      'Équipements Sportifs',
      'Cadeaux & Souvenirs',
      'Articles Divers'
    ],
    description: 'Large gamme d\'articles divers, fournitures de bureau et produits du quotidien.',
    image: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&q=80&w=800',
    prompts: {
      main: "Commercial product photography of diverse office supplies and home organizer items on a clean warm background, professional e-commerce style.",
      banner: "Banner with home supplies, notebooks, board games arranged on a modern shelf, bright studio lighting, minimalist aesthetic.",
      categoryCover: "Cover photography for everyday goods, featuring neatly folded fabrics, wooden kitchenware, and stationary on a white surface, professional catalog.",
      promo: "Promotional campaign showcasing customized gifts and handy gadgets under soft studio spot lighting, dynamic product presentation."
    }
  },
  {
    id: 'tous',
    name: 'tous',
    displayName: 'Tous les Produits',
    icon: 'ShoppingBag',
    subcategories: [
      'Nouveautés',
      'Produits Populaires',
      'Produits en Promotion',
      'Produits Recommandés',
      'Meilleures Ventes',
      'Tous les Produits'
    ],
    description: 'Explorez l\'intégralité des produits congolais de notre catalogue.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    prompts: {
      main: "Stunning wide-angle showcase of a premium boutique displaying a collection of diverse premium local products, warm lighting, high-end marketplace design.",
      banner: "Epic catalog banner displaying a fusion of traditional crafts, fresh organic food products, and modern local apparel on high-end pedestals, soft studio lighting.",
      categoryCover: "Creative high-contrast flatlay of various Congolese products representing all sectors, from coffee beans to handmade fashion bags, professional design.",
      promo: "Special promotional advertising image showing a premium shopping box overflowing with various boutique items, glowing golden accents, commercial-grade."
    }
  },
  {
    id: 'plus',
    name: 'plus',
    displayName: 'Plus de Catégories',
    icon: 'Plus',
    subcategories: [
      'Construction & BTP',
      'Automobile & Pièces',
      'Santé & Bien-être',
      'Éducation & Formation',
      'Services Professionnels',
      'Tourisme & Loisirs',
      'Immobilier',
      'Logistique & Transport',
      'Événements & Communication',
      'Environnement & Recyclage'
    ],
    description: 'Découvrez des services, formations et autres domaines professionnels en RD Congo.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    prompts: {
      main: "Abstract conceptual design representing local professional services, construction, and training programs, crisp modern style, isolated clean workspace background.",
      banner: "Wide high-tech banner illustrating logistics, construction plans, and professional workspace tools in a clean corporate style.",
      categoryCover: "Aesthetic composition showing miniature building models, educational books, and medical devices arranged professionally on a glass table.",
      promo: "Dynamic advertising layout promoting business training, construction equipment, and tourism opportunities in Goma, modern business feel."
    }
  }
];

export const INITIAL_VENDORS: Vendor[] = [
  {
    id: 'vendor_savoirs',
    name: 'Savoirs de nos Terres',
    logo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    description: 'Coopérative de transformation agroalimentaire engagée pour la valorisation du patrimoine agricole de la RDC.',
    sales: 1240,
    rating: 4.8,
    joinedDate: '2024-01-15',
    productsCount: 8,
    revenue: 4520000
  },
  {
    id: 'vendor_kpalime_art',
    name: 'Artisans Réunis de Goma',
    logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    description: 'Créateurs passionnés de poteries, sculptures en bois et objets d\'art éco-conçus en plein cœur de la RDC.',
    sales: 420,
    rating: 4.9,
    joinedDate: '2024-03-10',
    productsCount: 5,
    revenue: 3120000
  },
  {
    id: 'vendor_congo_cosme',
    name: 'CongoCosmétiques Naturels',
    logo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    description: 'Gamme de soins d\'exception pour le visage et le corps formulée à base de Beurre de Karité pur et huiles précieuses locales.',
    sales: 890,
    rating: 4.7,
    joinedDate: '2024-02-01',
    productsCount: 6,
    revenue: 2980000
  },
  {
    id: 'vendor_soltech',
    name: 'SolTech Équipements',
    logo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    description: 'Ingénieurs congolais engagés dans le développement d\'équipements agricoles et kits solaires durables.',
    sales: 150,
    rating: 4.6,
    joinedDate: '2024-04-18',
    productsCount: 4,
    revenue: 12400000
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod_cafe_kivu',
    name: 'Café Arabica Bio du Kivu',
    category: 'agroalimentaire',
    subcategory: 'Café & Cacao',
    price: 15000,
    originalPrice: 18000,
    description: 'Café d\'exception de variété Arabica cultivé sur les hauts plateaux volcaniques entourant le Lac Kivu. Certifié biologique et issu du commerce équitable, il présente des notes aromatiques de chocolat noir, d\'agrumes et un corps riche et velouté. Torréfié localement par nos partenaires de Bukavu.',
    images: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.9,
    reviewsCount: 124,
    vendorId: 'vendor_savoirs',
    vendorName: 'Savoirs de nos Terres',
    stock: 240,
    isDayDeal: true,
    features: ['100% Arabica de Spécialité', 'Origine Kivu (Bukavu / Goma)', 'Certifié Agriculture Biologique'],
    weight: '500g',
    tags: ['Café', 'Kivu', 'Boisson', 'Petit Déjeuner', 'RDC']
  },
  {
    id: 'prod_chocolat_virunga',
    name: 'Chocolat Noir Artisanal de Virunga (70%)',
    category: 'agroalimentaire',
    subcategory: 'Café & Cacao',
    price: 9000,
    description: 'Chocolat d\'origine pure et éthique, fabriqué de la fève à la tablette avec des fèves de cacao rares cultivées en bordure du Parc National des Virunga. Un goût intense et fruité révélant des nuances subtiles de fruits rouges sauvages et d\'épices douces. Soutenez la biodiversité locale à chaque bouchée.',
    images: [
      'https://images.unsplash.com/photo-1548907040-4d42b52125ca?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.8,
    reviewsCount: 48,
    vendorId: 'vendor_savoirs',
    vendorName: 'Savoirs de nos Terres',
    stock: 150,
    features: ['70% Cacao d\'Origine Sauvage', 'Fait main au Kivu', 'Sans conservateur ni lécithine'],
    weight: '100g',
    tags: ['Chocolat', 'Virunga', 'Confiserie', 'Bio']
  },
  {
    id: 'prod_farine_manioc',
    name: 'Farine de Fufu de Manioc Extra (Chicwangue)',
    category: 'agroalimentaire',
    subcategory: 'Produits Céréaliers',
    price: 6000,
    description: 'Farine de manioc raffinée de qualité premium, idéalement moulue pour préparer un fufu congolais léger, lisse et sans grumeaux. Fabriquée à partir de tubercules de manioc sélectionnés du Kongo Central, trempés et séchés traditionnellement pour préserver ce goût authentique tant apprécié à Kinshasa.',
    images: [
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.9,
    reviewsCount: 215,
    vendorId: 'vendor_savoirs',
    vendorName: 'Savoirs de nos Terres',
    stock: 550,
    isDayDeal: true,
    features: ['Sans gluten', '100% Manioc Naturel de la RDC', 'Séchage traditionnel au soleil'],
    weight: '2kg',
    tags: ['Manioc', 'Fufu', 'Farine', 'Chicwangue', 'Kinshasa']
  },
  {
    id: 'prod_moambe_sauce',
    name: 'Moambé Concentré Premium (Mwamba)',
    category: 'agroalimentaire',
    subcategory: 'Produits Transformés',
    price: 8000,
    originalPrice: 10000,
    description: 'Pâte de noix de palme pure et onctueuse, pilée selon la recette traditionnelle pour concocter l\'authentique Poulet à la Moambé (Mwamba), plat national de la République Démocratique du Congo. Gagnez du temps sans perdre de saveur : ajoutez simplement vos herbes, ail, oignons et viandes.',
    images: [
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.7,
    reviewsCount: 89,
    vendorId: 'vendor_savoirs',
    vendorName: 'Savoirs de nos Terres',
    stock: 300,
    features: ['100% pulpe de palme naturelle', 'Sans colorant ni arôme chimique', 'Conservation longue durée'],
    weight: '800g',
    tags: ['Moambe', 'Sauce', 'Palme', 'Mwamba', 'Cuisine Congolaise']
  },
  {
    id: 'prod_the_bukavu',
    name: 'Thé Noir Royal de Bukavu (Feuilles Entières)',
    category: 'agroalimentaire',
    subcategory: 'Boissons',
    price: 5000,
    description: 'Un thé noir d\'altitude exceptionnel, récolté à la main feuille à feuille dans les collines brumeuses entourant la ville de Bukavu au Sud-Kivu. Sa couleur cuivrée, ses notes maltées and son goût puissant en font un choix revigorant pour démarrer la journée.',
    images: [
      'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.6,
    reviewsCount: 34,
    vendorId: 'vendor_savoirs',
    vendorName: 'Savoirs de nos Terres',
    stock: 110,
    features: ['Altitude de culture: 1800m', 'Récolté à la main', 'Riche en théine et antioxydants'],
    weight: '250g',
    tags: ['Thé Noir', 'Bukavu', 'Boisson', 'Kivu']
  },
  {
    id: 'prod_jus_bissap_rdc',
    name: 'Jus de Bissap & Gingembre du Congo',
    category: 'agroalimentaire',
    subcategory: 'Boissons',
    price: 3500,
    description: 'Boisson rafraîchissante traditionnelle préparée à base d\'infusion de fleurs d\'hibiscus rouges (Bissap/Foléré) du Congo, délicatement relevée de gingembre frais pressé et d\'un soupçon de menthe. À déguster glacé pour une énergie naturelle instantanée.',
    images: [
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.8,
    reviewsCount: 76,
    vendorId: 'vendor_savoirs',
    vendorName: 'Savoirs de nos Terres',
    stock: 180,
    features: ['Fleurs d\'hibiscus biologiques', 'Gingembre piquant naturel', 'Sans édulcorant de synthèse'],
    weight: '50cl',
    tags: ['Bissap', 'Jus', 'Frais', 'Gingembre', 'Boisson']
  },
  {
    id: 'prod_miel_equateur',
    name: 'Miel Sauvage de l\'Équateur (Forêt Tropicale)',
    category: 'agroalimentaire',
    subcategory: 'Produits Bio',
    price: 22000,
    description: 'Miel de forêt d\'une pureté rare, récolté de manière éco-responsable par les communautés locales au cœur de la forêt tropicale de la Province de l\'Équateur. Un miel brut ambré foncé, riche des nectars de fleurs sauvages tropicales d\'Afrique Centrale. Goût boisé et floral complexe.',
    images: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.9,
    reviewsCount: 57,
    vendorId: 'vendor_savoirs',
    vendorName: 'Savoirs de nos Terres',
    stock: 95,
    features: ['100% brut non filtré', 'Récolte sauvage préservant l\'écosystème', 'Riche en oligo-éléments'],
    weight: '500g',
    tags: ['Miel', 'Équateur', 'Sauvage', 'Forêt']
  },
  {
    id: 'prod_ndakala_seche',
    name: 'Sardines Ndakala Séchées (Lac Tanganyika)',
    category: 'agroalimentaire',
    subcategory: 'Poissons & Fruits de Mer',
    price: 15000,
    description: 'Les célèbres Ndakala, petits poissons séchés pêchés au filet de manière artisanale sur les eaux du Lac Tanganyika. Très prisés dans la cuisine traditionnelle congolaise, ils sont savoureux frits avec des tomates et piments ou incorporés dans des sauces de légumes (Pondu).',
    images: [
      'https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.8,
    reviewsCount: 92,
    vendorId: 'vendor_savoirs',
    vendorName: 'Savoirs de nos Terres',
    stock: 140,
    features: ['Pêche sauvage durable', 'Séchage hygiénique optimisé', 'Source exceptionnelle de calcium et oméga-3'],
    weight: '500g',
    tags: ['Ndakala', 'Poisson Séché', 'Tanganyika', 'Gastronomie Congolaise']
  },
  {
    id: 'prod_panier_tress_goma',
    name: 'Panier Déco en Raphia Tressé de Goma',
    category: 'artisanat',
    subcategory: 'Vannerie',
    price: 35000,
    description: 'Splendide panier décoratif tressé à la main à partir de fibres de raphia sauvage et paille teintes de manière écologique. Réalisé avec patience par un collectif de femmes artisanes de Goma, ce panier arbore des motifs géométriques traditionnels symbolisant l\'unité.',
    images: [
      'https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.9,
    reviewsCount: 38,
    vendorId: 'vendor_kpalime_art',
    vendorName: 'Artisans Réunis de Goma',
    stock: 45,
    features: ['Fibres de raphia naturel', '100% fait main à Goma', 'Teintures végétales non toxiques'],
    weight: '600g',
    tags: ['Panier', 'Raphia', 'Artisanat', 'Déco', 'Goma']
  },
  {
    id: 'prod_statue_ebene_chokwe',
    name: 'Masque Chokwe d\'Art en Bois d\'Ébène',
    category: 'artisanat',
    subcategory: 'Sculpture',
    price: 95000,
    description: 'Une œuvre d\'art sculpturale congolaise authentique. Ce masque cérémoniel de la tradition Chokwe est sculpté à la main dans un bloc de bois d\'ébène royal par des maîtres sculpteurs de Kikwit. Sa finition cirée met en valeur le veinage noir intense et brillant du bois précieux.',
    images: [
      'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.9,
    reviewsCount: 16,
    vendorId: 'vendor_kpalime_art',
    vendorName: 'Artisans Réunis de Goma',
    stock: 8,
    features: ['Bois d\'ébène massif certifié', 'Pièce d\'artisanat d\'art de collection', 'Chaque masque est unique'],
    weight: '2.5kg',
    tags: ['Sculpture', 'Masque', 'Ébène', 'Chokwe', 'Art Congolais']
  },
  {
    id: 'prod_savon_avocat_goma',
    name: 'Savon Noir Artisanal à l\'Avocat de Goma',
    category: 'beaute',
    subcategory: 'Savons Artisanaux',
    price: 4500,
    originalPrice: 6000,
    description: 'Formulé à base d\'ingrédients précieux du Kivu. Ce savon noir traditionnel intègre 30% d\'huile d\'avocat fraîche pressée à froid et du charbon actif volcanique de Goma. Il exfolie en douceur, purifie l\'épiderme et répare les peaux sèches ou acnéiques.',
    images: [
      'https://images.unsplash.com/photo-1607006342411-b0135a072fc4?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.8,
    reviewsCount: 83,
    vendorId: 'vendor_congo_cosme',
    vendorName: 'CongoCosmétiques Naturels',
    stock: 220,
    features: ['Huile d\'avocat pure pressée à froid', 'Charbon volcanique purifiant', 'Sans tensioactif de synthèse'],
    weight: '150g',
    tags: ['Savon', 'Avocat', 'Goma', 'Cosmétique', 'Peau Saine']
  },
  {
    id: 'prod_huile_avocat_goma',
    name: 'Huile d\'Avocat Extra-Vierge de Goma',
    category: 'beaute',
    subcategory: 'Huiles Naturelles',
    price: 25000,
    description: 'Un élixir de beauté pressé à froid à partir d\'avocats bios récoltés sur les flancs fertiles des montagnes du Kivu. Idéal pour nourrir en profondeur les cheveux crépus, régénérer la peau du visage et atténuer les cicatrices ou vergetures. Texture légère qui pénètre instantanément.',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.9,
    reviewsCount: 61,
    vendorId: 'vendor_congo_cosme',
    vendorName: 'CongoCosmétiques Naturels',
    stock: 40,
    features: ['100% Pure et Vierge', 'Pressée à froid à Goma', 'Riche en acides gras essentiels et vitamines A, D, E'],
    weight: '100ml',
    tags: ['Huile Avocat', 'Soin', 'Kivu', 'Beauté', 'Cheveux']
  },
  {
    id: 'prod_engrais_bio_congo',
    name: 'Engrais Organique Liquide Bio-Congo',
    category: 'vegetale',
    subcategory: 'Fertilisants',
    price: 15000,
    description: 'Engrais liquide 100% organique issu de la biotechnologie agricole du Kongo Central. Élaboré par fermentation aérobie contrôlée de coproduits agricoles locaux riches en azote, phosphore et potassium. Améliore la structure du sol et double le rendement maraîcher.',
    images: [
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.7,
    reviewsCount: 14,
    vendorId: 'vendor_soltech',
    vendorName: 'SolTech Équipements',
    stock: 35,
    features: ['Agrément phytosanitaire RDC', 'Formule concentrée à diluer', 'Idéal pour le manioc et maraîchers'],
    weight: '1L',
    tags: ['Engrais', 'Bio', 'Congo Central', 'Agriculture']
  },
  {
    id: 'prod_kit_solaire_congo',
    name: 'Kit Solaire Autonome "Congo-Énergie" 150W',
    category: 'technologie',
    subcategory: 'Énergie Solaire',
    price: 450000,
    originalPrice: 500000,
    description: 'Kit d\'électrification autonome performant conçu par des ingénieurs locaux pour pallier les défis d\'énergie en RDC. Comprend un panneau solaire silicium de 150W, un onduleur hybride avec batterie intégrée au Phosphate de Lithium de dernière génération (LiFePO4), 5 points lumineux LED haute puissance et un répartiteur USB.',
    images: [
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.8,
    reviewsCount: 19,
    vendorId: 'vendor_soltech',
    vendorName: 'SolTech Équipements',
    stock: 15,
    features: ['Garantie de 3 ans RDC', 'Batterie LiFePO4 ultra-sécurisée', 'Recharge complète en 4h de soleil'],
    weight: '18kg',
    tags: ['Solaire', 'Électricité', 'Kit Énergie', 'Kinshasa', 'Rural']
  },
  {
    id: 'prod_robe_liputa_wax',
    name: 'Robe Ajustée Moderne en Pagne Liputa',
    category: 'mode',
    subcategory: 'Mode Femme',
    price: 120000,
    description: 'Sublime création de haute couture confectionnée à Kinshasa à partir d\'authentique pagne Liputa (Super-Wax Congolais). Une coupe cintrée moderne qui célèbre les formes tout en intégrant des empiècements géométriques contemporains. Parfaite pour les cérémonies comme pour la vie quotidienne.',
    images: [
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=600'
    ],
    rating: 4.9,
    reviewsCount: 45,
    vendorId: 'vendor_kpalime_art',
    vendorName: 'Artisans Réunis de Goma',
    stock: 12,
    features: ['Coton de qualité supérieure', 'Cousu sur mesure et doublé', 'Teintes vibrantes résistantes aux lavages'],
    weight: '800g',
    tags: ['Robe', 'Liputa', 'Wax', 'Kinshasa', 'Mode Congolaise']
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev_1',
    productId: 'prod_cafe_kivu',
    userName: 'Jean-Pierre Mukendi',
    rating: 5,
    comment: 'Un café d\'une finesse incroyable ! Je retrouve exactement les parfums terreux et chocolatés du Kivu de ma jeunesse. Le fait qu\'il soutienne directement les producteurs locaux est un immense plus.',
    date: '2026-05-18'
  },
  {
    id: 'rev_2',
    productId: 'prod_cafe_kivu',
    userName: 'Masengo Kabeya',
    rating: 5,
    comment: 'Excellent café, torréfaction maîtrisée et grains réguliers. Idéal pour notre machine expresso à la maison à Kinshasa. Je recommande vivement.',
    date: '2026-06-05'
  },
  {
    id: 'rev_3',
    productId: 'prod_farine_manioc',
    userName: 'Kabasele Mwamba',
    rating: 5,
    comment: 'La qualité est impeccable. C\'est exactement le fufu congolais de mon enfance. Très fine, sans grumeaux, et le goût est exceptionnel. Ma femme et moi commandons régulièrement.',
    date: '2026-06-18'
  },
  {
    id: 'rev_4',
    productId: 'prod_kit_solaire_congo',
    userName: 'Banza Kabulo',
    rating: 5,
    comment: 'Installé dans ma résidence secondaire près de Lubumbashi. Ce kit fait tourner les lumières, la télévision, et charge tous nos appareils sans aucun problème. Excellent travail des ingénieurs congolais !',
    date: '2026-04-30'
  }
];
