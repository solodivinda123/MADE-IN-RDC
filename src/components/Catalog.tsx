/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Wheat, Sparkles, Cpu, Hammer, Sprout, Shirt, 
  Filter, SlidersHorizontal, ChevronRight, Info
} from 'lucide-react';
import { Category, Product } from '../types';
import { CATEGORIES } from '../data/products';
import ProductCard from './ProductCard';

interface CatalogProps {
  products: Product[];
  categories: Category[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (p: Product) => void;
  wishlist: Product[];
  onQuickView: (p: Product) => void;
}

export default function Catalog({
  products,
  categories,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onAddToCart,
  onToggleWishlist,
  wishlist,
  onQuickView
}: CatalogProps) {
  const [selectedSub, setSelectedSub] = useState<string>('');
  const [priceRange, setPriceRange] = useState<number>(300000); // CFA Max
  const [sortBy, setSortBy] = useState<string>('relevance');

  // Map icon names to Lucide icon components
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wheat': return <Wheat className="w-4 h-4" />;
      case 'Sparkles': return <Sparkles className="w-4 h-4" />;
      case 'Cpu': return <Cpu className="w-4 h-4" />;
      case 'Hammer': return <Hammer className="w-4 h-4" />;
      case 'Sprout': return <Sprout className="w-4 h-4" />;
      case 'Shirt': return <Shirt className="w-4 h-4" />;
      default: return <Wheat className="w-4 h-4" />;
    }
  };

  const activeCategoryDetails = useMemo(() => {
    return categories.find(c => c.name === selectedCategory) || categories[0];
  }, [categories, selectedCategory]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Category (only if no search query, or as a fallback. Let's make search global by default)
    if (selectedCategory && !searchQuery) {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by Subcategory
    if (selectedSub && !searchQuery) {
      result = result.filter(p => p.subcategory === selectedSub);
    }

    // Filter by Search Query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.vendorName.toLowerCase().includes(q) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
      );
    }

    // Filter by Price (CFA)
    result = result.filter(p => p.price <= priceRange);

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'deals') {
      result.sort((a, b) => (b.isDayDeal ? 1 : 0) - (a.isDayDeal ? 1 : 0));
    }

    return result;
  }, [products, selectedCategory, selectedSub, searchQuery, priceRange, sortBy]);

  // Format price helper
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(price).replace('CDF', 'FC');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" id="catalog-section">
      {/* Category Banner or Search Banner Display */}
      {searchQuery ? (
        <div 
          className="relative rounded-2xl overflow-hidden mb-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-950 border border-slate-200 text-white min-h-[160px] md:min-h-[220px] p-6 md:p-8 flex flex-col justify-center text-left"
          id="search-banner"
        >
          <div className="relative z-20 max-w-2xl" id="search-banner-text">
            <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400 font-bold">
              Recherche Dunya
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold uppercase mt-1 mb-2 tracking-tight">
              Résultats pour &ldquo;{searchQuery}&rdquo;
            </h2>
            <p className="text-sm text-slate-200 font-medium leading-relaxed mb-4">
              Voici tous les produits de Dunya Marketplace correspondants à votre recherche en direct des producteurs congolais.
            </p>
            <button 
              onClick={() => setSearchQuery('')}
              className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-bold px-3.5 py-1.5 rounded-lg transition-all shadow-sm cursor-pointer"
            >
              Voir tous les rayons
            </button>
          </div>
        </div>
      ) : (
        activeCategoryDetails && (
          <div 
            className="relative rounded-2xl overflow-hidden mb-8 bg-slate-900 border border-slate-200 text-white min-h-[160px] md:min-h-[220px] p-6 md:p-8 flex flex-col justify-center"
            id="category-banner"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent z-10" />
            <img
              src={activeCategoryDetails.image}
              alt={activeCategoryDetails.displayName}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center z-0 opacity-40"
            />

            <div className="relative z-20 max-w-2xl text-left" id="banner-text">
              <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400 font-bold">
                {selectedSub ? `${activeCategoryDetails.displayName} > ${selectedSub}` : 'Rayon RDC'}
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold uppercase mt-1 mb-2 tracking-tight">
                {activeCategoryDetails.displayName}
              </h2>
              <p className="text-sm text-slate-200 font-medium mb-4 leading-relaxed">
                {activeCategoryDetails.description}
              </p>

            </div>
          </div>
        )
      )}

      <div className="flex flex-col lg:flex-row gap-8" id="catalog-layout">
        {/* SIDEBAR FILTERS PANEL */}
        <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-6" id="catalog-sidebar text-left">
          {/* A. CATEGORIES BLOCK (With Icons, replacing emojis completely!) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-left" id="sidebar-categories">
            <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
              <span>TOUTES LES CATÉGORIES</span>
            </h3>
            
            <div className="flex flex-col gap-1" id="category-selector-list">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.name);
                    setSelectedSub('');
                    setSearchQuery('');
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all group cursor-pointer ${
                    selectedCategory === cat.name
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={selectedCategory === cat.name ? 'text-amber-300' : 'text-slate-400 group-hover:text-indigo-600'}>
                      {getCategoryIcon(cat.icon)}
                    </span>
                    <span>{cat.displayName}</span>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform ${
                    selectedCategory === cat.name ? 'text-white' : 'text-slate-400'
                  }`} />
                </button>
              ))}
            </div>
          </div>

          {/* B. SUBCATEGORIES FOR ACTIVE CATEGORY */}
          {activeCategoryDetails && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-left" id="sidebar-subcategories">
              <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                <Filter className="w-4 h-4 text-indigo-600" />
                <span>SOUS-RAYONS</span>
              </h3>
              
              <div className="flex flex-col gap-1.5" id="subcategories-checklist">
                <button
                  onClick={() => {
                    setSelectedSub('');
                    setSearchQuery('');
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                    selectedSub === '' && !searchQuery
                      ? 'bg-indigo-50 text-indigo-700 font-bold'
                      : 'text-slate-500 hover:text-slate-950 font-medium'
                  }`}
                >
                  Tout voir
                </button>
                {activeCategoryDetails.subcategories.map((sub) => (
                  <button
                    key={sub}
                    onClick={() => {
                      setSelectedSub(sub);
                      setSearchQuery('');
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                      selectedSub === sub && !searchQuery
                        ? 'bg-indigo-50 text-indigo-700 font-bold'
                        : 'text-slate-500 hover:text-slate-950 font-medium'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* C. PRICE RANGE (CFA) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-left" id="sidebar-price">
            <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider mb-3 pb-2 border-b border-slate-100">
              BUDGET MAX (FC)
            </h3>
            
            <div className="pt-2">
              <input
                type="range"
                min="500"
                max="300000"
                step="500"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex items-center justify-between mt-3 text-xs font-mono font-bold text-slate-600">
                <span>500 FC</span>
                <span className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                  {formatPrice(priceRange)}
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* PRODUCT GRID SECTION */}
        <main className="flex-1 text-left" id="catalog-main">
          {/* Filtering bar and Sorting controllers */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" id="catalog-toolbar">
            <div className="text-xs text-slate-500 font-bold" id="catalog-counter">
              Affichage de <span className="text-slate-900 font-black">{filteredProducts.length}</span> produit(s) disponible(s)
            </div>

            {/* Sorters */}
            <div className="flex items-center gap-3" id="catalog-sorters">
              <label htmlFor="sort-dropdown" className="text-xs font-bold text-slate-600 uppercase">Trier par:</label>
              <select
                id="sort-dropdown"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 focus:outline-hidden focus:border-indigo-600 cursor-pointer"
              >
                <option value="relevance">Pertinence</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="rating">Mieux notés</option>
                <option value="deals">Deals du Jour</option>
              </select>
            </div>
          </div>

          {/* Catalog grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={wishlist.some(w => w.id === product.id)}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center max-w-xl mx-auto" id="empty-catalog">
              <Info className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h4 className="font-extrabold text-slate-900 text-lg uppercase tracking-tight mb-2">Aucun Produit Trouvé</h4>
              <p className="text-xs text-slate-400 font-medium leading-relaxed mb-6">
                Nous n&apos;avons pas trouvé de produits correspondant à vos critères de recherche ou de prix dans le rayon sélectionné. Essayez d&apos;élargir votre recherche ou de réinitialiser vos filtres.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSub('');
                  setPriceRange(300000);
                  setSelectedCategory('agroalimentaire');
                }}
                className="bg-indigo-600 text-white font-bold text-xs px-4 py-2 rounded-xl hover:bg-indigo-700 cursor-pointer shadow-sm shadow-indigo-100"
              >
                Réinitialiser les Filtres
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
