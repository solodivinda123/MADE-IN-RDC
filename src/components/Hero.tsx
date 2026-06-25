/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowRight, Flame, Landmark, Leaf, Truck, Users } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onExplore: (category?: string) => void;
}

export default function Hero({ onExplore }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: 'DÉCOUVREZ UNE LARGE SÉLECTION DE PRODUITS AUTHENTIQUES',
      subtitle: 'Produits 100% locaux en direct de nos coopératives agricoles et artisans d’art de la RD Congo.',
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=1400',
      tag: 'Coopérative Locale',
      accentColor: 'from-indigo-950/90 to-transparent',
      actionText: 'Parcourir les Produits',
      category: 'agroalimentaire'
    },
    {
      title: 'L’EXCELLENCE DE L’ARTISANAT ET TEXTILES CONGOLAIS',
      subtitle: 'Paniers tressés à Goma, poteries d’art et pagnes wax cousus main de Kinshasa.',
      image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=1400',
      tag: 'Savoir-Faire Ancestral',
      accentColor: 'from-slate-900/90 to-transparent',
      actionText: 'Découvrir la Mode & Artisanat',
      category: 'artisanat'
    },
    {
      title: 'BEAUTÉ ET BIEN-ÊTRE AU NATUREL',
      subtitle: 'La pureté du Beurre de Karité brut, Savon Noir et de l’Huile d’Avocat de Goma de qualité supérieure.',
      image: 'https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&q=80&w=1400',
      tag: 'Soins Naturels & Bio',
      accentColor: 'from-indigo-900/90 to-transparent',
      actionText: 'Explorer les Cosmétiques',
      category: 'beaute'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full bg-[#F8FAFC] py-6" id="hero-section">
      <div className="max-w-7xl mx-auto px-6" id="hero-container">
        {/* Carousel Container */}
        <div className="relative rounded-3xl overflow-hidden h-[300px] md:h-[450px] shadow-md border border-slate-200 bg-slate-950" id="hero-carousel">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                index === activeSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              {/* Background image */}
              <img
                src={slide.image}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transform scale-102 transition-transform duration-[6000ms]"
              />
              {/* Overlay gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.accentColor} via-slate-950/45 to-slate-950/20`} />
 
              {/* Text content card */}
              <div className="absolute inset-0 flex items-center px-6 md:px-16 z-20">
                <div className="max-w-2xl text-white text-left">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400 text-slate-950 mb-3.5 shadow-sm">
                    {slide.tag}
                  </span>
                  
                  <h1 className="text-2xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight uppercase mb-4 drop-shadow-md">
                    {slide.title}
                  </h1>
                  
                  <p className="text-sm md:text-base text-slate-100 font-medium leading-relaxed mb-6 max-w-xl drop-shadow-sm">
                    {slide.subtitle}
                  </p>
 
                  <button
                    onClick={() => onExplore(slide.category)}
                    className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 md:px-6 py-3 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md hover:shadow-lg active:scale-98 cursor-pointer"
                  >
                    <span>{slide.actionText}</span>
                    <ArrowRight className="w-4 h-4 md:w-5 h-5 text-amber-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
 
          {/* Dots controller */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-20">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === activeSlide ? 'bg-amber-400 w-6' : 'bg-white/50 hover:bg-white'
                }`}
                title={`Go to slide ${i+1}`}
              />
            ))}
          </div>
        </div>
 
        {/* Value Propositions / Key Badges (Matching screenshot style, elevated layout) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-6" id="value-props">
          <div className="bg-white p-2.5 sm:p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-2.5 sm:gap-3.5 text-left min-h-[72px] sm:min-h-[84px]">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Truck className="w-4 h-4 sm:w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight break-words">Livraison Assurée</h4>
              <p className="text-[10px] sm:text-xs text-slate-400 font-medium leading-tight mt-0.5 break-words">Sécurisée à Kinshasa & provinces</p>
            </div>
          </div>
 
          <div className="bg-white p-2.5 sm:p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-2.5 sm:gap-3.5 text-left min-h-[72px] sm:min-h-[84px]">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 sm:w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight break-words">SAV & Coopératives</h4>
              <p className="text-[10px] sm:text-xs text-slate-400 font-medium leading-tight mt-0.5 break-words">Service client direct et chaleureux</p>
            </div>
          </div>
 
          <div className="bg-white p-2.5 sm:p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-2.5 sm:gap-3.5 text-left min-h-[72px] sm:min-h-[84px]">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Landmark className="w-4 h-4 sm:w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight break-words">Paiement 100% Sûr</h4>
              <p className="text-[10px] sm:text-xs text-slate-400 font-medium leading-tight mt-0.5 break-words">M-Pesa, Airtel, Orange & Cartes</p>
            </div>
          </div>
 
          <div className="bg-white p-2.5 sm:p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-2.5 sm:gap-3.5 text-left min-h-[72px] sm:min-h-[84px]">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Leaf className="w-4 h-4 sm:w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight break-words">100% Origine RDC</h4>
              <p className="text-[10px] sm:text-xs text-slate-400 font-medium leading-tight mt-0.5 break-words">Valorisation de nos terres</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
