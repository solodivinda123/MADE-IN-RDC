/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  X, Star, ShoppingCart, ShieldCheck, Heart, Sparkles, 
  Sparkle, Globe, Loader2, Copy, Check, MessageSquare, Send 
} from 'lucide-react';
import { Product, Review, Category } from '../types';
import { CATEGORIES } from '../data/products';
import { simulateTranslation } from '../lib/aiSimulator';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (p: Product) => void;
  isWishlisted: boolean;
  reviews: Review[];
  onAddReview: (productId: string, rating: number, comment: string) => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  reviews,
  onAddReview
}: ProductDetailModalProps) {
  if (!product) return null;

  // Review states
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>('');

  // Translation States
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationLang, setTranslationLang] = useState<'fr' | 'en'>('fr');
  const [translatedDesc, setTranslatedDesc] = useState<string | null>(null);

  // Find reviews specifically for this product
  const productReviews = reviews.filter(r => r.productId === product.id);

  // Translate description (Simulated locally for 100% static client-side operation)
  const handleTranslateDescription = async () => {
    setIsTranslating(true);
    const target = translationLang === 'fr' ? 'en' : 'fr';
    const originalText = translatedDesc || product.description;

    try {
      // Simulate a small delay for realistic UX transitions
      await new Promise(resolve => setTimeout(resolve, 550));
      const translatedText = simulateTranslation(originalText, target);
      setTranslatedDesc(translatedText);
      setTranslationLang(target);
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la traduction.");
    } finally {
      setIsTranslating(false);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return alert("Veuillez saisir votre commentaire.");
    onAddReview(product.id, newRating, newComment.trim());
    setNewComment('');
    alert("Merci ! Votre avis a été publié avec succès.");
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
    <div className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn" id="product-detail-overlay">
      
      {/* Modal Dialog container */}
      <div 
        className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col md:flex-row border border-slate-200"
        id="product-detail-modal"
      >
        {/* Absolute Close button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 z-20 p-2 bg-white/90 hover:bg-slate-50 text-slate-700 hover:text-black rounded-full border border-slate-200 shadow-xs cursor-pointer transition-colors"
          title="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Hand: Image view */}
        <div className="w-full md:w-[45%] bg-slate-50 p-6 flex flex-col justify-between border-r border-slate-200 shrink-0 text-left" id="modal-left">
          <div className="space-y-4">
            {/* Main Product image */}
            <div className="w-full aspect-square bg-white rounded-2xl overflow-hidden shadow-xs border border-slate-200" id="modal-image-view">
              <img
                src={product.images[0]}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 justify-start" id="modal-image-badges">
              <span className="bg-indigo-50 text-indigo-700 border border-indigo-100 text-[10px] font-bold px-2.5 py-1 rounded-md">
                Conditionnement: {product.weight || '350g'}
              </span>
              <span className="bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold px-2.5 py-1 rounded-md">
                Coopérative Locale
              </span>
            </div>
          </div>
        </div>

        {/* Right Hand: Description, reviews and buy actions */}
        <div className="p-6 md:p-8 flex-1 flex flex-col justify-between text-left space-y-6" id="modal-right">
          <div>
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest block mb-1">
              {product.subcategory} &bull; RAYON {product.category}
            </span>
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 leading-tight uppercase tracking-tight mb-2">
              {product.name}
            </h2>

            {/* Ratings summary and stock count */}
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-1">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-200'}`} />
                  ))}
                </div>
                <span className="text-xs font-black text-slate-900 font-mono ml-1">{product.rating}</span>
                <span className="text-xs text-slate-400 font-medium">({productReviews.length} avis)</span>
              </div>

              <div className="w-px h-3 bg-slate-200" />

              <span className="text-xs font-semibold text-indigo-700">
                Coopérative : <span className="font-bold underline">{product.vendorName}</span>
              </span>
            </div>

            {/* Pricing Section */}
            <div className="flex items-baseline gap-2.5 mb-4">
              <span className="text-2xl font-black text-slate-900 tracking-tight">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-slate-400 line-through font-semibold">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Description (With translation helper) */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">DESCRIPTION</span>
                
                {/* Translator Button */}
                <button
                  onClick={handleTranslateDescription}
                  disabled={isTranslating}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer"
                >
                  {isTranslating ? (
                    <>
                      <Loader2 className="w-3 h-3 animate-spin text-indigo-600" />
                      <span>Traduction...</span>
                    </>
                  ) : (
                    <>
                      <Globe className="w-3.5 h-3.5 text-amber-400" />
                      <span>{translationLang === 'fr' ? 'Traduire en Anglais' : 'Traduit en Français'}</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-bold">
                {translatedDesc || product.description}
              </p>

              {/* Product key bullet points */}
              {product.features && (
                <ul className="list-disc pl-4 text-xs text-slate-500 font-medium space-y-1 pt-2">
                  {product.features.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              )}
            </div>

            {/* CTA action buttons */}
            <div className="flex items-center gap-3" id="modal-cta-buttons">
              <button
                onClick={() => onAddToCart(product)}
                disabled={product.stock <= 0}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm shadow-indigo-100 cursor-pointer active:scale-98 transition-transform disabled:opacity-40"
              >
                <ShoppingCart className="w-4 h-4 text-amber-400" />
                <span>Ajouter au Panier</span>
              </button>

              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-3 rounded-xl border transition-all cursor-pointer ${
                  isWishlisted 
                    ? 'bg-red-50 border-red-200 text-red-500' 
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-600 hover:text-red-500'
                }`}
                title="Wishlist"
              >
                <Heart className="w-5 h-5 fill-current" />
              </button>
            </div>
          </div>

          {/* REVIEWS & VERIFIED COMMENTS AREA */}
          <div className="border-t border-slate-100 pt-6 space-y-5" id="reviews-area">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
              Avis des Clients Vérifiés ({productReviews.length})
            </span>

            {/* List */}
            <div className="space-y-3 max-h-[140px] overflow-y-auto pr-2" id="reviews-list">
              {productReviews.length > 0 ? (
                productReviews.map((r) => (
                  <div key={r.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-extrabold text-slate-900">{r.userName}</div>
                      <div className="text-[10px] text-slate-400 font-semibold">{r.date}</div>
                    </div>
                    <div className="flex items-center text-amber-400 mb-1.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < r.rating ? 'fill-current' : 'text-slate-200'}`} />
                      ))}
                    </div>
                    <p className="text-slate-600 font-bold">{r.comment}</p>
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-400 font-mono text-center py-2">
                  Aucun avis pour le moment. Soyez le premier à donner votre avis !
                </div>
              )}
            </div>

            {/* Submit interactive review form */}
            <form onSubmit={handleReviewSubmit} className="bg-slate-50 p-3 rounded-xl space-y-2 border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-600 uppercase">Laisser un avis :</span>
                
                {/* Rating selection selector */}
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setNewRating(val)}
                      className="p-0.5 focus:outline-hidden cursor-pointer"
                    >
                      <Star className={`w-4 h-4 ${val <= newRating ? 'text-amber-400 fill-current' : 'text-slate-300'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Écrivez votre commentaire ici..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full bg-white border border-slate-200 focus:border-indigo-600 rounded-lg py-1.5 pl-3 pr-10 text-xs outline-hidden"
                />
                <button
                  type="submit"
                  disabled={!newComment.trim()}
                  className="absolute right-1.5 top-1 p-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-amber-400" />
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
