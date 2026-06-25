/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, ShoppingCart, Eye, Heart, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (p: Product) => void;
  isWishlisted: boolean;
  onQuickView: (p: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onQuickView
}: ProductCardProps) {
  // Format price in Congolese francs
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price).replace('CDF', 'FC');
  };

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount 
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <div 
      className="group bg-white rounded-2xl border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden relative"
      id={`product-card-${product.id}`}
    >
      {/* Badges / Quick Actions Overlay */}
      <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-2" id="card-badges">
        {product.isDayDeal && (
          <span className="bg-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
            Deal du Jour
          </span>
        )}
        {hasDiscount && (
          <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-2xs">
            -{discountPercent}%
          </span>
        )}
        <span className="bg-indigo-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-md tracking-wider uppercase">
          100% RDC
        </span>
      </div>

      {/* Floating Action Menu */}
      <div className="absolute top-3.5 right-3.5 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" id="card-actions">
        <button
          onClick={() => onToggleWishlist(product)}
          className={`p-2 rounded-xl border shadow-xs transition-all ${
            isWishlisted 
              ? 'bg-red-50 border-red-200 text-red-500' 
              : 'bg-white border-slate-100 text-slate-500 hover:text-red-500'
          }`}
          title="Wishlist"
        >
          <Heart className="w-4 h-4 fill-current" />
        </button>
        <button
          onClick={() => onQuickView(product)}
          className="p-2 rounded-xl bg-white border border-slate-100 text-slate-500 hover:text-indigo-600 shadow-xs transition-all"
          title="Quick View"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Image Gallery Container */}
      <div 
        onClick={() => onQuickView(product)}
        className="w-full aspect-square bg-slate-50 overflow-hidden cursor-pointer relative group-hover:opacity-95 transition-opacity shrink-0"
        id="image-container"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
        />
        {/* Out of Stock banner */}
        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-bold text-sm uppercase">
            Rupture de Stock
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="p-4 flex-1 flex flex-col" id="card-details">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
          {product.subcategory}
        </span>
        
        <h3 
          onClick={() => onQuickView(product)}
          className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 cursor-pointer transition-colors line-clamp-1 mb-1.5"
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Rating stars */}
        <div className="flex items-center gap-1 mb-3" id="rating-stars">
          <div className="flex items-center text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-200'}`} 
              />
            ))}
          </div>
          <span className="text-[11px] text-slate-400 font-medium">({product.reviewsCount})</span>
        </div>

        {/* Stock status indicator */}
        <div className="text-[11px] font-semibold mb-3 flex items-center gap-1.5" id="stock-indicator">
          {product.stock > 0 ? (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span className="text-emerald-700 font-mono">{product.stock} en stock</span>
            </>
          ) : (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
              <span className="text-red-600">Rupture</span>
            </>
          )}
        </div>

        {/* Pricing and CTA Button Row */}
        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between" id="price-and-cta">
          <div className="flex flex-col">
            {hasDiscount && (
              <span className="text-xs text-slate-400 line-through font-medium">
                {formatPrice(product.originalPrice!)}
              </span>
            )}
            <span className="text-base font-black text-slate-900 tracking-tight">
              {formatPrice(product.price)}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            disabled={product.stock <= 0}
            className={`p-2.5 rounded-xl transition-all ${
              product.stock > 0
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer active:scale-95 shadow-sm shadow-indigo-100'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
            title="Add to Cart"
          >
            <ShoppingCart className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
