/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShoppingCart, Heart, Search, PhoneCall, User, ShieldCheck, 
  Globe, HelpCircle, X, Trash2, ArrowRight, AlertCircle 
} from 'lucide-react';
import { CartItem, Product } from '../types';

interface HeaderProps {
  lang: 'fr' | 'en';
  setLang: (l: 'fr' | 'en') => void;
  currentTab: 'home' | 'shop' | 'vendor' | 'checkout';
  setCurrentTab: (tab: 'home' | 'shop' | 'vendor' | 'checkout') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cart: CartItem[];
  onUpdateCartQty: (productId: string, qty: number) => void;
  onRemoveFromCart: (productId: string) => void;
  wishlist: Product[];
  onRemoveFromWishlist: (p: Product) => void;
  onOpenAiAssistant: () => void;
}

export default function Header({
  lang,
  setLang,
  currentTab,
  setCurrentTab,
  searchQuery,
  setSearchQuery,
  cart,
  onUpdateCartQty,
  onRemoveFromCart,
  wishlist,
  onRemoveFromWishlist,
  onOpenAiAssistant
}: HeaderProps) {
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showWishDrawer, setShowWishDrawer] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleLogoClick = () => {
    setSearchQuery('');
    setCurrentTab('home');
  };

  // Format Price helper
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(price).replace('CDF', 'FC');
  };

  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm" id="main-header">
      {/* 1. TOP UTILITY BAR (West African Localized Header) */}
      <div className="w-full bg-indigo-950 text-indigo-100 py-2 px-6 text-xs font-semibold md:flex md:justify-between md:items-center border-b border-indigo-900" id="top-bar">
        <div className="flex items-center gap-6 justify-center md:justify-start" id="top-bar-left">
          <span className="flex items-center gap-1.5 text-indigo-200">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            {lang === 'fr' ? 'Livraison Assurée - Garantie 100% Local' : 'Assured Delivery - 100% Local Guarantee'}
          </span>
          <span className="hidden sm:flex items-center gap-1.5 text-indigo-200">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            {lang === 'fr' ? 'Bienvenue sur la vitrine de la RD Congo' : 'Welcome to the DR Congo showcase'}
          </span>
        </div>
        
        <div className="flex items-center gap-6 justify-center md:justify-end mt-1 md:mt-0" id="top-bar-right">
          <a href="tel:+243830969818" className="flex items-center gap-1.5 hover:text-amber-400 transition-colors text-indigo-200">
            <PhoneCall className="w-3.5 h-3.5 text-indigo-300" />
            <span>INFOLINE: (+243) 830 969 818</span>
          </a>
          
          <button 
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            className="flex items-center gap-1 hover:text-amber-400 transition-colors font-bold cursor-pointer text-indigo-200"
          >
            <Globe className="w-3.5 h-3.5 text-indigo-300" />
            <span>{lang === 'fr' ? 'FR' : 'EN'}</span>
          </button>
        </div>
      </div>

      {/* 2. MAIN NAV BAR */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4" id="mid-navbar">
        {/* Logo / Branding */}
        <div className="flex items-center justify-between" id="branding">
          <button 
            onClick={handleLogoClick} 
            className="flex items-center gap-2.5 focus:outline-hidden cursor-pointer"
            id="logo-btn"
          >
            {/* New Logo Image */}
            <img 
              src="https://influential-pink-ra3ildj4.edgeone.app/logo%201.png" 
              alt="Dunya Logo" 
              referrerPolicy="no-referrer"
              className="h-16 md:h-20 w-auto object-contain transition-all duration-300 hover:scale-105"
              id="header-logo-image"
            />
          </button>

          {/* Mobile quick actions */}
          <div className="flex items-center gap-3 md:hidden">
            <button 
              onClick={onOpenAiAssistant}
              className="p-2 text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-full transition-colors relative"
              title="Dunya AI"
            >
              <HelpCircle className="w-6 h-6 animate-pulse" />
            </button>
            <button 
              onClick={() => setShowCartDrawer(true)}
              className="p-2 text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-full transition-colors relative"
              title="Cart"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search Engine */}
        <div className="flex-1 max-w-xl" id="search-container">
          <div className="relative">
            <input
              type="text"
              placeholder={lang === 'fr' ? 'Rechercher du café de Kivu, thé, chicwangue, art...' : 'Search for Kivu coffee, tea, chicwangue, crafts...'}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (currentTab !== 'shop') setCurrentTab('shop');
              }}
              className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-indigo-600 rounded-xl py-2.5 pl-4 pr-10 text-sm outline-hidden transition-all text-slate-900 placeholder-slate-400 focus:ring-1 focus:ring-indigo-600"
              id="search-input"
            />
            <button className="absolute right-3 top-2.5 text-slate-400 hover:text-indigo-600" id="search-btn">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action icons / Navigation buttons */}
        <div className="hidden md:flex items-center gap-5" id="navbar-actions">
          {/* Navigation Links */}
          <nav className="flex items-center gap-1.5 mr-4 border-r border-slate-150 pr-4">
            <button
              onClick={() => { setSearchQuery(''); setCurrentTab('home'); }}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                currentTab === 'home' && searchQuery === ''
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
              }`}
              id="nav-home"
            >
              {lang === 'fr' ? 'Accueil' : 'Home'}
            </button>
            <button
              onClick={() => setCurrentTab('shop')}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                currentTab === 'shop' || searchQuery !== ''
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
              }`}
              id="nav-shop"
            >
              {lang === 'fr' ? 'Boutique' : 'Shop'}
            </button>
            <button
              onClick={() => setCurrentTab('vendor')}
              className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all border border-dashed border-indigo-200 text-indigo-700 bg-indigo-50/50 hover:bg-indigo-100/50 cursor-pointer ${
                currentTab === 'vendor' ? 'bg-indigo-100/50' : ''
              }`}
              id="nav-vendor"
            >
              {lang === 'fr' ? 'Espace Vendeur' : 'Vendor Portal'}
            </button>
          </nav>

          {/* Dunya AI floating assistant trigger */}
          <button
            onClick={onOpenAiAssistant}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-800 text-white font-bold text-sm hover:opacity-95 shadow-md shadow-indigo-100/70 transition-all cursor-pointer active:scale-95"
            id="assistant-trigger"
          >
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span>Dunya AI</span>
          </button>

          {/* Wishlist Icon */}
          <button
            onClick={() => setShowWishDrawer(true)}
            className="p-2 text-slate-500 hover:text-red-500 hover:bg-slate-50 rounded-xl transition-all relative cursor-pointer"
            title="Wishlist"
            id="wishlist-trigger"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            )}
          </button>

          {/* Cart Icon */}
          <button
            onClick={() => setShowCartDrawer(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100/80 cursor-pointer active:scale-95"
            id="cart-trigger"
          >
            <ShoppingCart className="w-4.5 h-4.5 text-indigo-100" />
            <span className="text-sm font-bold">{lang === 'fr' ? 'Mon Panier' : 'My Cart'}</span>
            {cartCount > 0 && (
              <span className="bg-white text-indigo-600 text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center ml-1 shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* --- CART DRAWER OVERLAY --- */}
      {showCartDrawer && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-end animate-fadeIn" id="cart-drawer-overlay">
          <div className="w-full sm:w-[380px] bg-white h-full shadow-2xl flex flex-col justify-between text-left border-l border-slate-200" id="cart-drawer-content">
            
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between" id="cart-drawer-header">
              <div className="flex items-center gap-2 text-slate-900">
                <ShoppingCart className="w-5 h-5 text-indigo-600" />
                <h3 className="font-extrabold text-sm uppercase tracking-wider">Votre Panier</h3>
                <span className="bg-indigo-50 text-indigo-600 text-xs font-bold px-2 py-0.5 rounded-full">{cartCount}</span>
              </div>
              <button 
                onClick={() => setShowCartDrawer(false)}
                className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4" id="cart-drawer-body">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div key={item.product.id} className="flex gap-4 pb-4 border-b border-slate-100 text-xs">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-xl object-cover bg-slate-50 border border-slate-100"
                    />
                    <div className="flex-1 space-y-1">
                      <h4 className="font-bold text-slate-900 line-clamp-1">{item.product.name}</h4>
                      <p className="text-[10px] text-slate-400 font-medium">{item.product.subcategory} &bull; Poids: {item.product.weight || '350g'}</p>
                      
                      <div className="flex items-center justify-between pt-1">
                        {/* Quantity control */}
                        <div className="flex items-center border border-slate-200 rounded-md bg-slate-50">
                          <button
                            onClick={() => onUpdateCartQty(item.product.id, item.quantity - 1)}
                            className="px-2 py-0.5 hover:bg-slate-200 font-bold"
                          >
                            -
                          </button>
                          <span className="px-2 text-[11px] font-bold text-slate-800">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateCartQty(item.product.id, item.quantity + 1)}
                            className="px-2 py-0.5 hover:bg-slate-200 font-bold"
                          >
                            +
                          </button>
                        </div>

                        {/* Trash */}
                        <button
                          onClick={() => onRemoveFromCart(item.product.id)}
                          className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-slate-400 space-y-2">
                  <AlertCircle className="w-10 h-10 mx-auto text-slate-300" />
                  <p className="font-bold text-sm text-slate-700">Votre panier est vide</p>
                  <p className="text-[11px] leading-relaxed text-slate-400">Découvrez nos rayons et soutenez nos producteurs locaux.</p>
                </div>
              )}
            </div>

            {/* Footer calculations & checkout action */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-100 bg-slate-50/50 space-y-4" id="cart-drawer-footer">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500">Sous-total :</span>
                  <span className="font-black text-sm text-slate-900">{formatPrice(subtotal)}</span>
                </div>
                
                <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                  * Les frais de port et modalités de paiement local (M-Pesa, Airtel Money, Orange Money) sont calculés lors de l&apos;étape de livraison.
                </p>

                <button
                  onClick={() => {
                    setShowCartDrawer(false);
                    setCurrentTab('checkout');
                  }}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-indigo-100 active:scale-95 transition-all"
                >
                  <span>Passer au Paiement Sécurisé</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* --- WISHLIST DRAWER OVERLAY --- */}
      {showWishDrawer && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-end animate-fadeIn" id="wish-drawer-overlay">
          <div className="w-full sm:w-[380px] bg-white h-full shadow-2xl flex flex-col justify-between text-left border-l border-slate-200" id="wish-drawer-content">
            
            {/* Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between" id="wish-header">
              <div className="flex items-center gap-2 text-slate-900">
                <Heart className="w-5 h-5 text-red-500 fill-current" />
                <h3 className="font-extrabold text-sm uppercase tracking-wider">Favoris Sauvegardés</h3>
                <span className="bg-red-50 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full">{wishlist.length}</span>
              </div>
              <button 
                onClick={() => setShowWishDrawer(false)}
                className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body list */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4" id="wish-body">
              {wishlist.length > 0 ? (
                wishlist.map((prod) => (
                  <div key={prod.id} className="flex gap-4 pb-4 border-b border-slate-100 text-xs items-center justify-between">
                    <div className="flex gap-4">
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-xl object-cover bg-slate-50 border border-slate-100 shrink-0"
                      />
                      <div className="text-left space-y-0.5">
                        <h4 className="font-bold text-slate-900 line-clamp-1">{prod.name}</h4>
                        <p className="text-[10px] text-slate-400 font-medium">{prod.subcategory}</p>
                        <span className="block font-black text-slate-900 font-mono">{formatPrice(prod.price)}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveFromWishlist(prod)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg"
                      title="Remove from favorites"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-slate-400 space-y-2">
                  <Heart className="w-10 h-10 mx-auto text-slate-200" />
                  <p className="font-bold text-sm text-slate-700">Aucun favori pour le moment</p>
                  <p className="text-[11px] text-slate-400">Enregistrez des coups de cœur pour les retrouver facilement.</p>
                </div>
              )}
            </div>

            <div className="p-5 border-t border-slate-100 bg-slate-50/50">
              <button
                onClick={() => {
                  setShowWishDrawer(false);
                  setCurrentTab('shop');
                }}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-sm"
              >
                Parcourir les Rayons
              </button>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
