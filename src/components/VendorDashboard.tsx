/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, Sparkles, TrendingUp, DollarSign, ShoppingBag, Star, 
  AlertTriangle, Copy, Check, BarChart3, ListOrdered, Edit, Trash2, Globe, Send, Loader2, ArrowRight
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Product, Vendor, Order } from '../types';
import { simulateCopywrite } from '../lib/aiSimulator';

interface VendorDashboardProps {
  products: Product[];
  orders: Order[];
  onAddProduct: (p: Omit<Product, 'id' | 'rating' | 'reviewsCount'>) => void;
  onUpdateStock: (productId: string, newStock: number) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
}

export default function VendorDashboard({
  products,
  orders,
  onAddProduct,
  onUpdateStock,
  onDeleteProduct,
  onUpdateOrderStatus
}: VendorDashboardProps) {
  // Vendor state
  const activeVendorId = 'vendor_savoirs'; // Simulated logged-in vendor "Savoirs de nos Terres"
  
  // Tab control
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'add-product' | 'inventory' | 'orders'>('analytics');

  // Form states
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdStock, setNewProdStock] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('agroalimentaire');
  const [newProdSub, setNewProdSub] = useState('Drinks');
  const [newProdDraft, setNewProdDraft] = useState('');
  const [newProdWeight, setNewProdWeight] = useState('500g');
  
  // AI Optimization States
  const [isAiOptimizing, setIsAiOptimizing] = useState(false);
  const [aiResult, setAiResult] = useState<{
    seoTitle: string;
    refinedDescription: string;
    bullets: string[];
    imagePrompt: string;
  } | null>(null);
  
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Filter vendor-specific items
  const vendorProducts = products.filter(p => p.vendorId === activeVendorId);
  const vendorOrders = orders.filter(o => o.items.some(item => item.product.vendorId === activeVendorId));

  // Compute stats
  const totalRevenue = vendorProducts.reduce((sum, p) => sum + (p.price * (100 - (p.stock % 20))), 4520000); // base simulated + custom
  const totalSales = vendorProducts.reduce((sum, p) => sum + (100 - (p.stock % 20)), 1240);
  const averageRating = 4.8;
  const stockAlertsCount = vendorProducts.filter(p => p.stock < 20).length;

  // Chart Data (Simulated local Togo currency sales)
  const revenueChartData = [
    { name: 'Jan', revenue: 420000, sales: 110 },
    { name: 'Fév', revenue: 650000, sales: 180 },
    { name: 'Mar', revenue: 820000, sales: 210 },
    { name: 'Avr', revenue: 580000, sales: 140 },
    { name: 'Mai', revenue: 950000, sales: 260 },
    { name: 'Juin', revenue: totalRevenue % 1500000, sales: 310 }
  ];

  const categoryDistributionData = [
    { category: 'Drinks', value: 45 },
    { category: 'Cereals', value: 30 },
    { category: 'Spices', value: 15 },
    { category: 'Sugars', value: 10 }
  ];

  // Optimize with Dunya AI copywriter (Simulated locally for 100% static client-side operation)
  const handleAiOptimize = async () => {
    if (!newProdName) return alert("Veuillez saisir au moins le nom du produit.");
    setIsAiOptimizing(true);
    try {
      // Simulate a small delay for a authentic natural typing feel
      await new Promise(resolve => setTimeout(resolve, 800));
      const data = simulateCopywrite(newProdName, newProdCategory, newProdDraft);
      setAiResult(data);
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la génération avec Dunya AI.");
    } finally {
      setIsAiOptimizing(false);
    }
  };

  const handleCopyPrompt = (promptText: string) => {
    navigator.clipboard.writeText(promptText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  // Publish / Submit Form
  const handleSubmitProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice || !newProdStock) {
      alert("Veuillez remplir les champs obligatoires (Nom, Prix, Stock).");
      return;
    }

    const finalName = aiResult ? aiResult.seoTitle : newProdName;
    const finalDesc = aiResult ? aiResult.refinedDescription : newProdDraft;
    const finalFeatures = aiResult ? aiResult.bullets : ['Produit 100% local', 'Fabrication de qualité'];

    onAddProduct({
      name: finalName,
      category: newProdCategory,
      subcategory: newProdSub,
      price: Number(newProdPrice),
      description: finalDesc,
      stock: Number(newProdStock),
      features: finalFeatures,
      weight: newProdWeight,
      images: [
        'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=400' // standard premium card image placeholder
      ],
      vendorId: activeVendorId,
      vendorName: 'Savoirs de nos Terres'
    });

    // Reset Form
    setNewProdName('');
    setNewProdPrice('');
    setNewProdStock('');
    setNewProdDraft('');
    setAiResult(null);
    setActiveSubTab('inventory');
    alert("Produit publié avec succès sur Dunya Marketplace !");
  };

  // Format FC Price Helper
  const formatFC = (val: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(val).replace('CDF', 'FC');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 text-left" id="vendor-dashboard">
      {/* Title section with local details */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-6 mb-8" id="dashboard-heading">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-pulse"></span>
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-indigo-600">
              VENDOR CENTER &bull; ACCRÉDITATION N° 243-CD-A9
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight uppercase">
            Espace Coopérative - Savoirs de nos Terres
          </h1>
          <p className="text-xs text-slate-500 font-bold mt-1">
            Gérez vos stocks, analysez vos ventes en direct et optimisez vos fiches produits grâce à notre intelligence artificielle intégrée.
          </p>
        </div>

        {/* Dashboard sub tabs controls */}
        <div className="flex items-center gap-2 mt-4 md:mt-0 bg-slate-100/70 p-1.5 rounded-xl border border-slate-200" id="subtab-buttons">
          <button
            onClick={() => setActiveSubTab('analytics')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'analytics' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 inline mr-1" />
            Ventes
          </button>
          <button
            onClick={() => setActiveSubTab('inventory')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'inventory' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 inline mr-1" />
            Stock ({vendorProducts.length})
          </button>
          <button
            onClick={() => setActiveSubTab('orders')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'orders' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5 inline mr-1" />
            Commandes ({vendorOrders.length})
          </button>
          <button
            onClick={() => setActiveSubTab('add-product')}
            className="px-3 py-1.5 rounded-lg text-xs font-extrabold bg-amber-400 text-slate-950 hover:bg-amber-500 transition-all flex items-center gap-1 shadow-sm cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3px]" />
            Nouveau
          </button>
        </div>
      </div>

      {/* METRICS ROW (Shopify standard layout) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8" id="metrics-row">
        {/* A. REVENUE CARD */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-left">
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Revenu Total (FC)</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-none font-mono">
            {formatFC(totalRevenue)}
          </h2>
          <div className="flex items-center gap-1.5 mt-2.5 text-[11px] text-emerald-600 font-bold">
            <TrendingUp className="w-3 h-3" />
            <span>+14.2% ce mois</span>
          </div>
        </div>

        {/* B. SALES CARD */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-left">
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ventes Totales</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-none font-mono">
            {totalSales} unités
          </h2>
          <div className="flex items-center gap-1.5 mt-2.5 text-[11px] text-emerald-600 font-bold">
            <TrendingUp className="w-3 h-3" />
            <span>+8.9% ce mois</span>
          </div>
        </div>

        {/* C. CLIENT RATING */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-left">
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Satisfaction</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-500 flex items-center justify-center">
              <Star className="w-4 h-4 fill-current" />
            </div>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-none font-mono">
            {averageRating} / 5
          </h2>
          <div className="flex items-center gap-1 mt-2.5 text-[11px] text-slate-400 font-bold">
            <span>Sur 148 avis vérifiés</span>
          </div>
        </div>

        {/* D. STOCK ALERT CARD */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-left">
          <div className="flex items-center justify-between mb-3.5">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Alerte Stocks</span>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              stockAlertsCount > 0 ? 'bg-red-50 text-red-600 animate-pulse' : 'bg-slate-50 text-slate-400'
            }`}>
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-none font-mono">
            {stockAlertsCount} alerte(s)
          </h2>
          <div className="flex items-center gap-1 mt-2.5 text-[11px] text-slate-400 font-bold">
            <span>Moins de 20 unités restants</span>
          </div>
        </div>
      </div>

      {/* ----------------- CORE TAB CONTENT ----------------- */}

      {/* 1. ANALYTICS GRAPHS VIEW */}
      {activeSubTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left" id="analytics-view">
          {/* Main Sales Over Time Chart */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2">
            <h3 className="font-extrabold text-slate-900 text-sm md:text-base uppercase tracking-tight mb-6">
              Courbe de Chiffre d&apos;Affaires (FC)
            </h3>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip formatter={(value) => [`${value} FC`, 'Revenu']} />
                  <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Subcategory distribution charts */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-extrabold text-slate-900 text-sm md:text-base uppercase tracking-tight mb-6">
              Ventes par Catégorie (%)
            </h3>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryDistributionData} layout="vertical" margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis dataKey="category" type="category" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip formatter={(value) => [`${value}%`, 'Volume']} />
                  <Bar dataKey="value" fill="#4f46e5" radius={[0, 8, 8, 0]} barSize={14} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* 2. ADD PRODUCT FORM WITH INTEGRATED COPYWRITING HELPER (AI-Driven Feature) */}
      {activeSubTab === 'add-product' && (
        <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm max-w-4xl mx-auto text-left" id="add-product-view">
          <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-slate-100">
            <Sparkles className="w-5 h-5 text-indigo-600 animate-pulse" />
            <h3 className="font-extrabold text-slate-900 text-base uppercase tracking-tight">
              Publier un Nouveau Produit de la Terre
            </h3>
          </div>

          <form onSubmit={handleSubmitProduct} className="space-y-6">
            {/* Essential draft inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Nom du produit (Ex: Confiture, Farine) *</label>
                <input
                  type="text"
                  placeholder="Draft: Confiture de mangue sauvage..."
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-600 rounded-xl px-4 py-2.5 text-sm outline-hidden text-slate-900 placeholder-slate-400"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Rayon Principal</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-900 outline-hidden"
                  >
                    <option value="agroalimentaire">Agroalimentaire</option>
                    <option value="artisanat">Artisanat</option>
                    <option value="beaute">Beauté & Cosmétiques</option>
                    <option value="vegetale">Production Végétale</option>
                    <option value="technologie">Technologie</option>
                    <option value="mode">Mode & Textile</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Sous-Rayon</label>
                  <input
                    type="text"
                    placeholder="Drinks, Spices, etc."
                    value={newProdSub}
                    onChange={(e) => setNewProdSub(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-900 outline-hidden"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Prix de vente public (FC) *</label>
                <input
                  type="number"
                  placeholder="Ex: 1500"
                  value={newProdPrice}
                  onChange={(e) => setNewProdPrice(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-hidden text-slate-900"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Quantité de Stock Initial *</label>
                <input
                  type="number"
                  placeholder="Ex: 120"
                  value={newProdStock}
                  onChange={(e) => setNewProdStock(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-hidden text-slate-900"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Conditionnement / Poids (Kg/L)</label>
                <input
                  type="text"
                  placeholder="Ex: 350g, 75cl, 1kg"
                  value={newProdWeight}
                  onChange={(e) => setNewProdWeight(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-hidden text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Notes d&apos;idées ou description brute (Draft de la coopérative)</label>
              <textarea
                rows={3}
                placeholder="Ex: Confiture faite avec des papayes de notre verger au Kivu. Pas d'eau ajoutée. Très sain."
                value={newProdDraft}
                onChange={(e) => setNewProdDraft(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-600 rounded-xl p-4 text-sm outline-hidden text-slate-900"
              />
            </div>

            {/* AI Optimization Trigger Panel */}
            <div className="bg-indigo-50/50 rounded-2xl p-5 border border-indigo-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-left">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5 animate-bounce" />
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs md:text-sm uppercase tracking-tight">
                    Optimiser votre fiche avec Dunya AI Copywriter
                  </h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed mt-0.5 max-w-lg font-bold">
                    Notre IA rédigera une description persuasive de niveau professionnel, créera vos arguments de vente et concevra un <strong>prompt d&apos;image studio</strong> pour votre photographe !
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAiOptimize}
                disabled={isAiOptimizing || !newProdName}
                className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black px-4 py-2.5 rounded-xl transition-all cursor-pointer disabled:opacity-50"
              >
                {isAiOptimizing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Rédaction en cours...</span>
                  </>
                ) : (
                  <>
                    <Globe className="w-4 h-4 text-amber-400" />
                    <span>Rédiger avec Dunya AI</span>
                  </>
                )}
              </button>
            </div>

            {/* Render AI Result if available */}
            {aiResult && (
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4 animate-fadeIn text-left" id="ai-optimized-result">
                <div className="flex items-center gap-1.5 text-xs font-black text-indigo-700 uppercase tracking-wider pb-2 border-b border-slate-200">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Version Optimisée par Dunya AI</span>
                </div>

                <div>
                  <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Titre de Boutique Suggéré</span>
                  <p className="text-sm font-bold text-slate-900">{aiResult.seoTitle}</p>
                </div>

                <div>
                  <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Description Persuasive Réduite</span>
                  <p className="text-xs text-slate-700 leading-relaxed font-bold">{aiResult.refinedDescription}</p>
                </div>

                <div>
                  <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Arguments Clés (Bullets)</span>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 font-bold">
                    {aiResult.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <span className="block text-[10px] font-bold text-indigo-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    📸 Prompt pour Génération d&apos;Image Commerciale (Studio Standard)
                  </span>
                  <p className="text-xs text-slate-500 font-mono italic mb-3 leading-relaxed">
                    &ldquo;{aiResult.imagePrompt}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(aiResult.imagePrompt)}
                    className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-indigo-600 hover:text-indigo-700 cursor-pointer"
                  >
                    {copiedPrompt ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Prompt copié !</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copier le prompt d&apos;image studio</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Validation row */}
            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3" id="form-validation">
              <button
                type="button"
                onClick={() => {
                  setNewProdName('');
                  setNewProdPrice('');
                  setNewProdStock('');
                  setNewProdDraft('');
                  setAiResult(null);
                  setActiveSubTab('inventory');
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-sm active:scale-95 transition-transform cursor-pointer"
              >
                Valider & Publier dans le Rayon
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 3. INVENTORY & STOCK MANAGEMENT TABLE */}
      {activeSubTab === 'inventory' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-left" id="inventory-view">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">
              Vos Références Produits en Stock
            </h3>
            <span className="text-xs text-slate-500 font-bold">
              Total: {vendorProducts.length} référence(s) active(s)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-wider border-b border-slate-200">
                  <th className="py-3 px-6">Produit</th>
                  <th className="py-3 px-6">Rayon</th>
                  <th className="py-3 px-6">Prix Public (FC)</th>
                  <th className="py-3 px-6">Stock Restant</th>
                  <th className="py-3 px-6">Satisfaction</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {vendorProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/50">
                    <td className="py-4 px-6 font-bold text-slate-900 flex items-center gap-3">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover bg-slate-50 border border-slate-100"
                      />
                      <div>
                        <div className="line-clamp-1">{p.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono font-bold mt-0.5">{p.weight || 'Poids N/A'}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-500">{p.subcategory}</td>
                    <td className="py-4 px-6 font-black text-slate-900">{formatFC(p.price)}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={p.stock}
                          onChange={(e) => onUpdateStock(p.id, Number(e.target.value))}
                          className="w-16 bg-slate-50 border border-slate-200 rounded-md px-2 py-1 text-center font-mono font-bold focus:outline-hidden focus:border-indigo-600"
                        />
                        {p.stock < 20 && (
                          <span className="text-[10px] bg-red-50 text-red-600 font-bold px-1.5 py-0.5 rounded-md flex items-center gap-1 border border-red-100 animate-pulse">
                            <AlertTriangle className="w-3 h-3" />
                            Alerte
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1.5 font-bold text-slate-900">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                        <span>{p.rating}</span>
                        <span className="text-slate-400">({p.reviewsCount})</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => onDeleteProduct(p.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. ORDERS & SHIPPING MANAGEMENT */}
      {activeSubTab === 'orders' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-left" id="orders-view">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">
              Historique des Commandes clients (Coopérative)
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-wider border-b border-slate-200">
                  <th className="py-3 px-6">ID Commande</th>
                  <th className="py-3 px-6">Date</th>
                  <th className="py-3 px-6">Client</th>
                  <th className="py-3 px-6">Articles commandés</th>
                  <th className="py-3 px-6">Total à payer (FC)</th>
                  <th className="py-3 px-6">Paiement / Statut</th>
                  <th className="py-3 px-6 text-right">Changer Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {vendorOrders.length > 0 ? (
                  vendorOrders.map((o) => (
                    <tr key={o.id} className="hover:bg-slate-50/50">
                      <td className="py-4 px-6 font-mono font-bold text-indigo-600">{o.id}</td>
                      <td className="py-4 px-6 font-bold text-slate-500">{o.date}</td>
                      <td className="py-4 px-6">
                        <div className="font-bold text-slate-900">{o.shippingAddress.fullName}</div>
                        <div className="text-[10px] text-slate-400 font-bold">{o.shippingAddress.phone} &bull; {o.shippingAddress.city}</div>
                      </td>
                      <td className="py-4 px-6">
                        <ul className="space-y-1">
                          {o.items.map((item, idx) => (
                            <li key={idx} className="font-bold text-slate-600">
                              {item.product.name} <span className="font-mono text-slate-400">(x{item.quantity})</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="py-4 px-6 font-black text-slate-900">{formatFC(o.totalAmount)}</td>
                      <td className="py-4 px-6">
                        <div className="flex flex-col gap-1">
                          <span className="inline-flex max-w-fit text-[9px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 font-mono border border-indigo-100 uppercase">
                            {o.paymentMethod === 'mpesa' ? 'M-Pesa Payé' : o.paymentMethod === 'airtel' ? 'Airtel Payé' : o.paymentMethod === 'orange' ? 'Orange Payé' : 'Carte Payée'}
                          </span>
                          <span className={`inline-flex max-w-fit text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                            o.status === 'delivered' 
                              ? 'bg-emerald-500 text-white' 
                              : o.status === 'shipped'
                              ? 'bg-blue-600 text-white'
                              : 'bg-amber-100 text-amber-800 animate-pulse'
                          }`}>
                            {o.status === 'delivered' ? 'Livré' : o.status === 'shipped' ? 'Expédié' : 'En traitement'}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {o.status === 'pending' && (
                            <button
                              onClick={() => onUpdateOrderStatus(o.id, 'processing')}
                              className="px-2 py-1 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold rounded-lg text-[10px] cursor-pointer shadow-xs"
                            >
                              Traiter
                            </button>
                          )}
                          {o.status === 'processing' && (
                            <button
                              onClick={() => onUpdateOrderStatus(o.id, 'shipped')}
                              className="px-2 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-[10px] cursor-pointer shadow-xs"
                            >
                              Expédier
                            </button>
                          )}
                          {o.status === 'shipped' && (
                            <button
                              onClick={() => onUpdateOrderStatus(o.id, 'delivered')}
                              className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-[10px] cursor-pointer shadow-xs"
                            >
                              Livrer
                            </button>
                          )}
                          {o.status === 'delivered' && (
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Finalisé</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400 font-bold font-mono">
                      Aucune commande enregistrée pour vos produits pour le moment.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
