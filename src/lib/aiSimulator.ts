/**
 * Dunya AI & Vendor Coprwriting Client-Side Simulation Engine
 * Runs 100% on the client for static deployment with zero external dependencies.
 */

// Simple database of catalog products for reference in recommendations
interface CatalogItem {
  name: string;
  price: string;
  category: string;
  description: string;
}

const catalog: CatalogItem[] = [
  { name: "Café du Kivu (Grains)", price: "25 000 FC", category: "Agroalimentaire", description: "Café Arabica d'exception torréfié artisanalement au Kivu." },
  { name: "Confiture de Papaye & Mangue", price: "15 000 FC", category: "Agroalimentaire", description: "Délicieuse confiture préparée avec des fruits mûris sous le soleil congolais." },
  { name: "Pochettes en Wax de Kinshasa", price: "35 000 FC", category: "Mode", description: "Magnifique pochette colorée façonnée à la main par nos couturières locales." },
  { name: "Farine de Manioc Premium (Kongo Central)", price: "10 000 FC", category: "Agroalimentaire", description: "Farine de manioc extra-fine et blanche pour un fufu traditionnel parfait." },
  { name: "Kit Solaire Congolais (Lumière)", price: "180 000 FC", category: "Technologie", description: "Kit d'éclairage solaire autonome pour les zones non connectées." },
  { name: "Poterie d'art de Goma", price: "45 000 FC", category: "Artisanat", description: "Poterie décorative cuite selon des techniques traditionnelles au Nord-Kivu." }
];

export interface CopywriteResult {
  seoTitle: string;
  refinedDescription: string;
  bullets: string[];
  imagePrompt: string;
}

/**
 * 1. Simulate Gemini Product Copywriting locally
 */
export function simulateCopywrite(name: string, category: string, initialDescription?: string): CopywriteResult {
  const desc = initialDescription?.trim() || "Produit local d'excellence, issu des meilleures terres de la République Démocratique du Congo.";
  
  return {
    seoTitle: `✨ ${name.toUpperCase()} - Trésor Authentique de la RDC (${category})`,
    refinedDescription: `${desc} Confectionné à la main avec une passion infinie par nos talentueux artisans congolais. Ce produit d'excellence allie savoir-faire ancestral et qualité irréprochable pour valoriser les richesses naturelles et culturelles du Grand Congo.`,
    bullets: [
      `🇨🇩 100% Origine RD Congo, soutenant directement les coopératives locales`,
      `🌱 Éco-responsable, naturel et fabriqué selon des procédés éthiques`,
      `📦 Emballage soigné préservant la fraîcheur et la qualité optimale`
    ],
    imagePrompt: `Professional commercial product photography of "${name}" in a premium studio setting, soft lighting, warm ambient background with subtle African geometric textures, ultra-realistic textures, 8K resolution, shot on 85mm lens.`
  };
}

/**
 * 2. Simulate Gemini Translation locally
 */
export function simulateTranslation(text: string, targetLang: 'fr' | 'en'): string {
  // Simple check if it's French and we want English, or vice-versa
  if (targetLang === 'en') {
    // Basic translation patterns for common words to make it look professional
    let translated = text
      .replace(/Café du Kivu/g, "Kivu Coffee")
      .replace(/Farine de manioc/g, "Cassava flour")
      .replace(/Pochettes en Wax/g, "Wax pouches")
      .replace(/Livraison/g, "Delivery")
      .replace(/Paiement/g, "Payment")
      .replace(/Confiture de/g, "Jam of")
      .replace(/fait en RDC/gi, "made in DRC")
      .replace(/RD Congo/g, "DR Congo")
      .replace(/République Démocratique du Congo/g, "Democratic Republic of the Congo")
      .replace(/produit local/gi, "local product")
      .replace(/qualité supérieure/gi, "premium quality")
      .replace(/coopératives locales/gi, "local cooperatives")
      .replace(/artisanal/gi, "handmade")
      .replace(/confectionné/gi, "crafted")
      .replace(/élégant/gi, "elegant")
      .replace(/savoureux/gi, "delicious");

    if (translated === text) {
      // If no match, add a clean bilingual touch
      return `[English Translation] ${text}\n\n*Translated with Dunya AI Translator - 100% local support. Feel free to contact us for specific questions!*`;
    }
    return translated;
  } else {
    // Translate back to French / ensure French
    return text.replace(/Kivu Coffee/g, "Café du Kivu")
      .replace(/Cassava flour/g, "Farine de manioc")
      .replace(/Wax pouches/g, "Pochettes en Wax");
  }
}

/**
 * 3. Simulate Dunya AI Assistant Chatbot responses
 */
export function simulateChat(userMessage: string, history: { role: string; content: string }[]): string {
  const msg = userMessage.toLowerCase();
  
  // Greeting
  if (msg.match(/\b(bonjour|salut|hello|hi|hey|bonsoir|yo)\b/)) {
    return `**Bonjour !** Je suis **Dunya AI**, votre guide et ambassadeur pour la plateforme **Made in RDCONGO**. 🇨🇩✨

Je suis là pour vous aider à découvrir le meilleur de notre terroir, de l'agroalimentaire aux objets d'art faits main. 

Que recherchez-vous aujourd'hui ?
- ☕ Du délicieux **Café du Kivu** ou des sirops locaux ?
- 👗 De la **mode en pagne Wax** ou Liputa ?
- 📦 Des informations sur la **livraison** à Kinshasa et en provinces ?`;
  }

  // Delivery / Shipping
  if (msg.match(/\b(livraison|livrer|frais|shipp|transport|kinshasa|province|adresse)\b/)) {
    return `📦 **Livraison & Logistique chez Dunya Marketplace**

Nous assurons des livraisons rapides et sécurisées :
* 📍 **À Kinshasa** : Livraison à domicile ou bureau en moins de 24h à 48h. Frais fixes de **5 000 FC**.
* ✈️ **En Provinces (Goma, Lubumbashi, etc.)** : Expédition par fret aérien sécurisé. Frais de **15 000 FC**.
* 🏢 **Notre Adresse** : 2732; Av Inga Q/ Adoula, Commune de Bandalungwa, Kinshasa, RDC.
* 📞 **Support Téléphonique** : **+243 830 969 818** ou **+243 831 700 110** (WhatsApp).`;
  }

  // Payment
  if (msg.match(/\b(paiement|payer|argent|m-pesa|mpesa|airtel|orange|carte|visa|fc|franc)\b/)) {
    return `💳 **Moyens de Paiement 100% Sécurisés**

Chez Dunya, nous acceptons toutes les options de paiement locales et internationales :
1. **Mobile Money** : M-Pesa, Airtel Money, Orange Money (très rapide et direct).
2. **Cartes Bancaires** : Cartes de crédit, Visa, Mastercard pour vos transactions en ligne.
3. **Paiement à la livraison** : Disponible sur Kinshasa pour certains articles.

*Toutes les transactions sont cryptées et protégées pour soutenir nos producteurs locaux en toute confiance.*`;
  }

  // Coffee / Café
  if (msg.match(/\b(cafe|café|kivu|boisson|graine|the|thé)\b/)) {
    return `☕ **Le Café d'exception de la RD Congo**

Notre produit phare est le **Café du Kivu (Grains ou Moulu)**. C'est un Arabica d'altitude d'une finesse incomparable, torréfié localement.

| Produit | Prix | Provenance | Vibe |
| :--- | :--- | :--- | :--- |
| **Café du Kivu Premium** | 25 000 FC | Kivu | Intense & Chocolaté |
| **Thé vert de Mulungu** | 12 000 FC | Sud-Kivu | Floral & Détox |
| **Sirop de Souchet** | 5 000 FC | Kinshasa | Doux & Énergisant |

Souhaitez-vous que je vous aide à en ajouter un au panier ?`;
  }

  // Art / Crafts / Fashion
  if (msg.match(/\b(art|artisanat|poterie|pagne|wax|liputa|robe|sac|pochette|couture|vetement|vêtement|mode)\b/)) {
    return `🎨 **Artisanat et Mode 100% RD Congo**

Chaque pièce raconte une histoire de nos terres. Nos produits coup de cœur :
* 👗 **Robes & Vestes en Pagne Liputa** : Des coupes modernes cintrées confectionnées par des couturières de Kinshasa.
* 👜 **Sacs & Pochettes en Wax** : Parfaits pour égayer vos tenues avec des motifs géométriques vibrants.
* 🏺 **Poterie d'art de Goma** : Façonnée avec de l'argile volcanique locale, un élément de décoration unique au monde.

*Chaque achat finance directement les artisans de nos coopératives locales partenaires.*`;
  }

  // Contact / Help
  if (msg.match(/\b(contact|aide|support|telephone|téléphone|whatsapp|tel|email|mail|bureau)\b/)) {
    return `📞 **Contactez l'Équipe Dunya Marketplace**

Nous sommes à votre entière disposition pour toute question ou commande spéciale :
* 📱 **Téléphone / WhatsApp** : **+243 830 969 818** ou **+243 831 700 110**
* ✉️ **E-mail** : support@made-in-rdcongo.org
* 🏢 **Adresse physique** : 2732; Av Inga Q/ Adoula, Commune de Bandalungwa, Kinshasa, République Démocratique du Congo.

*N'hésitez pas à nous appeler, notre service client est chaleureux et très réactif !*`;
  }

  // Recipe / Cook / Food
  if (msg.match(/\b(recette|cuisiner|manger|fufu|manioc|mpondu|plat|nourriture|sauce)\b/)) {
    return `🍳 **Une Recette Traditionnelle Congolaise : Le Fufu de Manioc & Mpondu**

Voici comment préparer un fufu congolais parfait avec notre **Farine de Manioc Premium** :

1. **La Bouillie de Base** : Portez de l'eau à ébullition dans une casserole.
2. **Le Mélange** : Versez la farine de manioc petit à petit tout en remuant vigoureusement avec une spatule en bois (*lutula*).
3. **Le Malaxage** : Malaxez la pâte contre les parois de la casserole jusqu'à l'obtention d'une boule lisse, élastique et sans grumeaux.
4. **Service** : Formez des boules et servez chaud avec un bon plat de *Mpondu* (feuilles de manioc) ou de sauce graine de palme (**Miab'deku Desi**).

*Bon appétit ! Tous ces ingrédients de base sont disponibles sur notre marketplace.*`;
  }

  // Default smart fallback response summarizing options
  return `Merci pour votre message ! En tant que conseiller **Dunya AI**, je vous suggère de jeter un coup d'œil à notre catalogue d'articles **100% Made in RDCONGO** :

* 🌾 **Agroalimentaire** : Confitures de fruits tropicaux, thé vert de Mulungu, farine de manioc et café de spécialité.
* 🎨 **Artisanat & Mode** : Poteries volcaniques de Goma, vêtements haut de gamme en Wax & Liputa.
* 💳 **Paiement & Livraison** : M-Pesa, Airtel Money, frais fixes de 5 000 FC pour Kinshasa.

Dites-moi quel domaine vous intéresse particulièrement ou posez-moi une question sur un de nos articles !`;
}
