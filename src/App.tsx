/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import VendorDashboard from './components/VendorDashboard';
import Checkout from './components/Checkout';
import ProductDetailModal from './components/ProductDetailModal';
import AiAssistant from './components/AiAssistant';
import { Product, CartItem, Order, Review, Category } from './types';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS, CATEGORIES } from './data/products';
import { Wheat, Landmark, Sparkles, MessageSquare, ArrowRight, Heart, ShoppingCart } from 'lucide-react';

export default function App() {
  // --- CORE STATE ---
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const [currentTab, setCurrentTab] = useState<'home' | 'shop' | 'vendor' | 'checkout'>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('agroalimentaire');

  // --- MODEL/STORE DATABASES (Sync to LocalStorage) ---
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('dunya_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('dunya_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('dunya_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem('dunya_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('dunya_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // --- MODAL / SIDEBAR VIEW CONTROL ---
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);

  // --- SYNCHRONIZATION EFFECT ---
  useEffect(() => {
    localStorage.setItem('dunya_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('dunya_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('dunya_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('dunya_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('dunya_orders', JSON.stringify(orders));
  }, [orders]);

  // --- DYNAMIC CART / WISHLIST HANDLERS ---
  const handleAddToCart = (product: Product) => {
    if (product.stock <= 0) return alert("Rupture de stock !");
    
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    alert(`${product.name} ajouté au panier !`);
  };

  const handleUpdateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((w) => w.id === product.id);
      if (exists) {
        return prev.filter((w) => w.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // --- INTERACTIVE SYSTEM CALLBACKS ---
  const handleAddReview = (productId: string, rating: number, comment: string) => {
    const newReview: Review = {
      id: `REV-${Math.floor(1000 + Math.random() * 9000)}`,
      productId,
      userName: 'Client Dunya',
      rating,
      comment,
      date: new Date().toLocaleDateString('fr-FR')
    };

    setReviews((prev) => [newReview, ...prev]);

    // Recompute product rating & review count average
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const matchingReviews = [newReview, ...reviews.filter((r) => r.productId === productId)];
          const avgRating = Number(
            (matchingReviews.reduce((sum, r) => sum + r.rating, 0) / matchingReviews.length).toFixed(1)
          );
          return {
            ...p,
            rating: avgRating,
            reviewsCount: matchingReviews.length
          };
        }
        return p;
      })
    );
  };

  const handleAddProductByVendor = (p: Omit<Product, 'id' | 'rating' | 'reviewsCount'>) => {
    const newProduct: Product = {
      ...p,
      id: `PRD-${Math.floor(1000 + Math.random() * 9000)}`,
      rating: 5.0,
      reviewsCount: 1,
      isDayDeal: false
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleUpdateProductStock = (productId: string, newStock: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock: newStock } : p))
    );
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleCompleteOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    // Clear cart after purchase
    setCart([]);
  };

  const handleUpdateOrderStatusByVendor = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  // Switch category quick action from slides or homepage
  const handleExploreCategory = (categoryName?: string) => {
    if (categoryName) {
      setSelectedCategory(categoryName);
    }
    setCurrentTab('shop');
  };

  // Format Price helper
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(price).replace('CDF', 'FC');
  };

  // Day Deals extraction
  const dayDeals = products.filter((p) => p.isDayDeal).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans" id="app-root">
      {/* 1. TOUTS-VUES HEADER & BANNER */}
      <Header
        lang={lang}
        setLang={setLang}
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cart={cart}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveFromCart={handleRemoveFromCart}
        wishlist={wishlist}
        onRemoveFromWishlist={(p) => handleToggleWishlist(p)}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
      />

      {/* 2. ROUTING LOGIC */}
      <main className="flex-1" id="main-content">
        
        {/* TAB A: HOME (Showcase Hero, Value proposal, Day deals, categories) */}
        {currentTab === 'home' && (
          <div className="space-y-6" id="home-view">
            <Hero onExplore={handleExploreCategory} />

            {/* DAY DEALS & HIGHLIGHTS */}
            <section className="max-w-7xl mx-auto px-6 py-8" id="deals-highlight">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 text-left">
                <div>
                  <div className="flex items-center gap-1.5 text-indigo-600 font-extrabold uppercase text-xs tracking-wider mb-1">
                    <Sparkles className="w-4 h-4 animate-bounce text-amber-400 fill-current" />
                    <span>Opportunités limitées</span>
                  </div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">
                    Les Deals du Jour - 100% RDCONGO
                  </h2>
                  <p className="text-xs text-slate-500 font-bold mt-1">
                    Bénéficiez de remises exceptionnelles négociées directement auprès de nos producteurs locaux partenaires.
                  </p>
                </div>
                <button
                  onClick={() => handleExploreCategory()}
                  className="inline-flex items-center gap-1.5 text-xs font-black text-indigo-600 hover:text-indigo-700 hover:underline mt-4 md:mt-0 cursor-pointer"
                >
                  <span>Voir tous les rayons</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Deals display list (Bento grids style) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="home-deals-grid">
                {dayDeals.map((prod) => {
                  const hasDiscount = prod.originalPrice && prod.originalPrice > prod.price;
                  const discountPercent = hasDiscount 
                    ? Math.round(((prod.originalPrice! - prod.price) / prod.originalPrice!) * 100)
                    : 0;
                  return (
                    <div 
                      key={prod.id} 
                      className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex gap-4 hover:shadow-md transition-all relative overflow-hidden group"
                    >
                      {/* Floating percentage */}
                      <span className="absolute top-2.5 left-2.5 bg-red-600 text-white font-black text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                        -{discountPercent}%
                      </span>

                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 md:w-24 md:h-24 rounded-xl object-cover bg-slate-50 border border-slate-100 shrink-0 transform group-hover:scale-102 transition-transform"
                      />
                      <div className="flex-1 flex flex-col justify-between text-left">
                        <div>
                          <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest">{prod.subcategory}</span>
                          <h4 
                            onClick={() => setQuickViewProduct(prod)}
                            className="font-black text-slate-900 text-sm group-hover:text-indigo-600 cursor-pointer transition-colors line-clamp-1 mt-0.5"
                          >
                            {prod.name}
                          </h4>
                          <p className="text-[11px] text-slate-400 mt-0.5 font-bold">Par: {prod.vendorName}</p>
                        </div>
                        
                        <div className="flex items-center justify-between border-t border-slate-100 pt-2 mt-2">
                          <div>
                            <span className="text-[10px] text-slate-400 line-through block leading-none">{formatPrice(prod.originalPrice!)}</span>
                            <span className="font-mono text-xs md:text-sm font-black text-slate-900">{formatPrice(prod.price)}</span>
                          </div>
                          <button
                            onClick={() => handleAddToCart(prod)}
                            className="p-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition-all cursor-pointer"
                            title="Acheter"
                          >
                            <ShoppingCart className="w-3.5 h-3.5 text-amber-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* TOGO PRODUCERS EMBASSY CARD */}
            <section className="max-w-7xl mx-auto px-6 py-8" id="producers-embassy">
              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 md:p-10 text-white text-left relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/30 z-0" />
                <div className="relative z-10 max-w-xl">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
                    Engagement Équitable & Social
                  </span>
                  <h3 className="text-xl md:text-3xl font-black uppercase mt-1 mb-3.5 tracking-tight text-white">
                    Soutenez l’Économie Locale Congolaise en Direct
                  </h3>
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-bold">
                    Dunya Marketplace est une plateforme certifiée qui élimine les intermédiaires spéculatifs. En achetant nos farines de manioc bio, cafés de Kivu purs et tissus tissés, vous versez un revenu direct et juste à plus de 45 coopératives de femmes et petits producteurs ruraux.
                  </p>
                </div>

                <div className="relative z-10 shrink-0 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setCurrentTab('shop')}
                    className="bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs px-5 py-3 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    Parcourir la Boutique
                  </button>
                  <button
                    onClick={() => setAiAssistantOpen(true)}
                    className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-5 py-3 rounded-xl border border-slate-700 transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 text-amber-400" />
                    <span>Discuter avec Dunya AI</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB B: SHOP / CATALOG BROWSER */}
        {currentTab === 'shop' && (
          <Catalog
            products={products}
            categories={CATEGORIES}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            onQuickView={(p) => setQuickViewProduct(p)}
          />
        )}

        {/* TAB C: VENDOR PORTAL */}
        {currentTab === 'vendor' && (
          <VendorDashboard
            products={products}
            orders={orders}
            onAddProduct={handleAddProductByVendor}
            onUpdateStock={handleUpdateProductStock}
            onDeleteProduct={handleDeleteProduct}
            onUpdateOrderStatus={handleUpdateOrderStatusByVendor}
          />
        )}

        {/* TAB D: CHECKOUT SECURE LOCAL PAYMENTS */}
        {currentTab === 'checkout' && (
          <Checkout
            cart={cart}
            onCompleteOrder={handleCompleteOrder}
            onBackToShop={() => setCurrentTab('shop')}
          />
        )}
      </main>

      {/* 3. FLOATING CHAT BALLOON (Easy Assistant access) */}
      {!aiAssistantOpen && (
        <button
          onClick={() => setAiAssistantOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-2xl transition-all cursor-pointer group flex items-center gap-2 border border-indigo-500 hover:border-amber-400 active:scale-95 animate-bounce"
          id="floating-chat-trigger"
        >
          <MessageSquare className="w-5 h-5 text-amber-400 fill-current" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-bold text-xs uppercase tracking-wider">
            Conseils AI Dunya
          </span>
        </button>
      )}

      {/* 4. MODALS & SIDEBARS RENDER */}
      <ProductDetailModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlist.some(w => w.id === quickViewProduct.id) : false}
        reviews={reviews}
        onAddReview={handleAddReview}
      />

      <AiAssistant
        isOpen={aiAssistantOpen}
        onClose={() => setAiAssistantOpen(false)}
      />

      {/* 5. FOOTER */}
      <footer className="bg-slate-950 text-white border-t border-slate-900 py-10 text-xs shrink-0" id="main-footer">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="space-y-3">
            <span className="text-sm font-black text-amber-400 uppercase tracking-wider">DUNYA MARKETPLACE &bull; RDCONGO</span>
            <p className="text-slate-300 leading-relaxed font-bold">
              Valoriser la production végétale, l&apos;artisanat d&apos;art et les spécialités de la RD Congo de manière éthique, juste et durable.
            </p>
          </div>
          <div className="space-y-2">
            <span className="text-sm font-black uppercase tracking-wider">Liens Utiles</span>
            <ul className="space-y-1.5 font-bold text-slate-400">
              <li><button onClick={() => setCurrentTab('home')} className="hover:text-white transition-colors cursor-pointer">Accueil</button></li>
              <li><button onClick={() => setCurrentTab('shop')} className="hover:text-white transition-colors cursor-pointer">Boutique & Rayons</button></li>
              <li><button onClick={() => setCurrentTab('vendor')} className="hover:text-white transition-colors cursor-pointer">Espace Producteurs (Coopérative)</button></li>
            </ul>
          </div>
          <div className="space-y-3">
            <span className="text-sm font-black uppercase tracking-wider">Contact & Support Local</span>
            <p className="text-slate-300 leading-relaxed font-bold">
              Adresse: 2732; Av Inga Q/ Adoula, Commune de Bandalungwa, Kinshasa, République Démocratique du Congo<br/>
              Tél: +243 830 969 818 / +243 831 700 110<br/>
              Email: support@made-in-rdcongo.org
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 border-t border-slate-900 mt-8 pt-6 text-center text-slate-500 font-black font-mono">
          &copy; {new Date().getFullYear()} Made in RDCONGO - Dunya Marketplace. Agrément National de l&apos;Économie Solidaire N° 442-RDC.
        </div>
      </footer>
    </div>
  );
}
