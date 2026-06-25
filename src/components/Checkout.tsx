/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CheckCircle, CreditCard, Landmark, MapPin, Phone, 
  ShieldCheck, ShoppingBag, Truck, User, ArrowLeft, ArrowRight, Printer 
} from 'lucide-react';
import { CartItem, Order } from '../types';

interface CheckoutProps {
  cart: CartItem[];
  onCompleteOrder: (order: Order) => void;
  onBackToShop: () => void;
}

export default function Checkout({ cart, onCompleteOrder, onBackToShop }: CheckoutProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  
  // Delivery Form states
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Kinshasa');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'airtel' | 'orange' | 'card'>('mpesa');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isProcessingPay, setIsProcessingPay] = useState(false);

  // Completed Order references
  const [finalOrder, setFinalOrder] = useState<Order | null>(null);

  // Calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shippingCost = city === 'Kinshasa' ? 5000 : 15000; // FC
  const totalAmount = cartSubtotal + shippingCost;

  // Format Price helper
  const formatFC = (val: number) => {
    return new Intl.NumberFormat('fr-CD', {
      style: 'currency',
      currency: 'CDF',
      minimumFractionDigits: 0
    }).format(val).replace('CDF', 'FC');
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (cart.length === 0) return alert("Votre panier est vide.");
      setStep(2);
    } else if (step === 2) {
      if (!fullName || !phone || !address) {
        alert("Veuillez remplir les informations obligatoires (Nom, Téléphone, Adresse).");
        return;
      }
      setStep(3);
    }
  };

  const handleSendOtp = () => {
    if (!mobileNumber) return alert("Veuillez saisir votre numéro mobile money.");
    setIsProcessingPay(true);
    setTimeout(() => {
      setIsOtpSent(true);
      setIsProcessingPay(false);
    }, 1500);
  };

  const handleConfirmPayment = () => {
    if (paymentMethod !== 'card' && !otpCode) return alert("Veuillez saisir le code de confirmation reçu.");
    
    setIsProcessingPay(true);
    
    setTimeout(() => {
      const newOrder: Order = {
        id: `CMD-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('fr-FR'),
        items: [...cart],
        totalAmount: totalAmount,
        shippingAddress: {
          fullName,
          phone,
          city,
          address,
          email: email || 'client@dunya-rdcongo.com'
        },
        paymentMethod: paymentMethod,
        status: 'pending'
      };

      setFinalOrder(newOrder);
      onCompleteOrder(newOrder);
      setIsProcessingPay(false);
      setStep(4);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8" id="checkout-container">
      {/* 1. PROGRESS STEPS BAR */}
      <div className="flex items-center justify-between max-w-xl mx-auto mb-10" id="progress-bar">
        {[
          { label: 'Panier', val: 1 },
          { label: 'Livraison', val: 2 },
          { label: 'Paiement', val: 3 },
          { label: 'Succès', val: 4 }
        ].map((s) => (
          <div key={s.val} className="flex items-center gap-2" id={`step-${s.val}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold ${
              step >= s.val ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'
            }`}>
              {s.val}
            </div>
            <span className={`text-xs font-extrabold ${step >= s.val ? 'text-indigo-600' : 'text-slate-400'}`}>
              {s.label}
            </span>
            {s.val < 4 && <div className={`w-6 h-0.5 ${step > s.val ? 'bg-indigo-600' : 'bg-slate-150'}`} />}
          </div>
        ))}
      </div>

      {/* 2. THREE-PANEL SECTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="checkout-grid">
        
        {/* LEFT COLUMN: MAIN STEP ACTION PANEL */}
        <div className="lg:col-span-2 space-y-6" id="left-action-panel">
          
          {/* STEP 1: REVIEW CART ITEMS */}
          {step === 1 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-left">
              <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Articles commandés ({cart.length})
              </h3>
              
              <div className="divide-y divide-slate-100 max-h-[320px] overflow-y-auto pr-2">
                {cart.map((item) => (
                  <div key={item.product.id} className="py-4 flex gap-4">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-xl object-cover bg-slate-50 border border-slate-100"
                    />
                    <div className="flex-1">
                      <h4 className="font-extrabold text-xs text-slate-900 leading-tight">{item.product.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-1 font-bold">{item.product.subcategory} &bull; Poids: {item.product.weight || 'N/A'}</p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-[11px] text-slate-500 font-bold">Quantité: <span className="font-black text-slate-900">{item.quantity}</span></span>
                        <span className="text-xs font-black text-slate-900 font-mono">{formatFC(item.product.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                <button
                  onClick={onBackToShop}
                  className="inline-flex items-center gap-1.5 text-xs font-black text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Continuer vos achats</span>
                </button>
                <button
                  onClick={handleNextStep}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black px-5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 transition-transform"
                >
                  <span>Confirmer la commande</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: ENTER SHIPPING DETAILS */}
          {step === 2 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5 text-left">
              <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">
                Informations de Livraison en RD Congo
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5">Nom et Prénom *</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Ex: Koffi Agbégni"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-slate-50/50 border border-slate-200 focus:border-indigo-500 rounded-xl py-2 pl-9 pr-4 text-xs font-bold outline-hidden transition-all text-slate-900"
                      required
                    />
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5">Téléphone WhatsApp (+243) *</label>
                  <div className="relative">
                    <input
                      type="tel"
                      placeholder="Ex: +243 830 969 818"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-50/50 border border-slate-200 focus:border-indigo-500 rounded-xl py-2 pl-9 pr-4 text-xs font-bold outline-hidden transition-all text-slate-900"
                      required
                    />
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5">Ville de livraison *</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-slate-50/50 border border-slate-200 focus:border-indigo-500 rounded-xl py-2 px-3 text-xs outline-hidden text-slate-900 font-black cursor-pointer"
                  >
                    <option value="Kinshasa">Kinshasa (Frais: 5000 FC)</option>
                    <option value="Lubumbashi">Lubumbashi (Frais: 15000 FC)</option>
                    <option value="Goma">Goma (Frais: 15000 FC)</option>
                    <option value="Bukavu">Bukavu (Frais: 15000 FC)</option>
                    <option value="Kisangani">Kisangani (Frais: 15000 FC)</option>
                    <option value="Matadi">Matadi (Frais: 15000 FC)</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5">Adresse de quartier / Indications *</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Ex: Agoè-Nyivé, à côté de l'église catholique"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-slate-50/50 border border-slate-200 focus:border-indigo-500 rounded-xl py-2 pl-9 pr-4 text-xs font-bold outline-hidden transition-all text-slate-900"
                      required
                    />
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5">Adresse Email (Facultatif)</label>
                <input
                  type="email"
                  placeholder="Ex: koffi@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-200 focus:border-indigo-500 rounded-xl py-2 px-4 text-xs font-bold outline-hidden text-slate-900"
                />
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-xs font-black text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Retour</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black px-5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 transition-transform"
                >
                  <span>Procéder au paiement</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAY VIA LOCAL MOBILE MONEY (FLOOZ / T-MONEY) OR CARD */}
          {step === 3 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5 text-left">
              <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">
                Moyen de Règlement Sécurisé en RD Congo
              </h3>
              
              <p className="text-xs text-slate-500 leading-relaxed font-bold">
                Choisissez votre moyen de paiement local. Les transactions mobiles sont cryptées de bout en bout et approuvées par Vodacom, Airtel et Orange RDC.
              </p>

              {/* Selector buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" id="payment-selectors">
                {/* M-Pesa */}
                <button
                  type="button"
                  onClick={() => { setPaymentMethod('mpesa'); setIsOtpSent(false); }}
                  className={`border rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer ${
                    paymentMethod === 'mpesa'
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 shadow-xs'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <Landmark className="w-5 h-5 text-red-600 animate-pulse" />
                  <span className="text-[10px] font-black uppercase font-mono">M-Pesa</span>
                </button>

                {/* Airtel Money */}
                <button
                  type="button"
                  onClick={() => { setPaymentMethod('airtel'); setIsOtpSent(false); }}
                  className={`border rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer ${
                    paymentMethod === 'airtel'
                      ? 'border-red-500 bg-red-50/30 text-red-950 shadow-xs'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <Landmark className="w-5 h-5 text-red-500" />
                  <span className="text-[10px] font-black uppercase font-mono">Airtel</span>
                </button>

                {/* Orange Money */}
                <button
                  type="button"
                  onClick={() => { setPaymentMethod('orange'); setIsOtpSent(false); }}
                  className={`border rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer ${
                    paymentMethod === 'orange'
                      ? 'border-orange-500 bg-orange-50/50 text-orange-950 shadow-xs'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <Landmark className="w-5 h-5 text-orange-600" />
                  <span className="text-[10px] font-black uppercase font-mono">Orange</span>
                </button>

                {/* Card */}
                <button
                  type="button"
                  onClick={() => { setPaymentMethod('card'); setIsOtpSent(false); }}
                  className={`border rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 shadow-xs'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-indigo-600" />
                  <span className="text-[10px] font-black uppercase font-mono">Visa / CB</span>
                </button>
              </div>

              {/* Mobile money details */}
              {paymentMethod !== 'card' ? (
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1.5">
                      Saisir votre numéro de compte {paymentMethod === 'mpesa' ? 'M-Pesa Vodacom' : paymentMethod === 'airtel' ? 'Airtel Money' : 'Orange Money RDC'}
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        placeholder="Ex: 81 234 56 78"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs outline-hidden font-bold font-mono text-slate-900"
                      />
                    </div>
                  </div>

                  {!isOtpSent ? (
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      disabled={isProcessingPay}
                      className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 font-black text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      {isProcessingPay ? 'Initiation en cours...' : 'Envoyer le Code OTP de confirmation'}
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <span className="text-[10px] bg-emerald-50 text-emerald-800 font-black px-2 py-0.5 rounded-md block text-center uppercase tracking-wider border border-emerald-100 font-mono animate-pulse">
                        Un SMS OTP de validation a été envoyé sur votre mobile
                      </span>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Code de validation reçu *</label>
                        <input
                          type="text"
                          maxLength={6}
                          placeholder="Saisir les 6 chiffres"
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-center tracking-widest text-sm font-black text-slate-900 focus:outline-hidden"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Numéro de Carte bancaire</label>
                    <input
                      type="text"
                      placeholder="4000 1234 5678 9010"
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs outline-hidden font-bold text-slate-900"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">Validité (MM/AA)</label>
                      <input
                        type="text"
                        placeholder="12/28"
                        className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs outline-hidden font-bold text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider mb-1">CVV (Dos)</label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs outline-hidden font-bold text-slate-900"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Action Validation row */}
              <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 text-xs font-black text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Retour</span>
                </button>
                <button
                  type="button"
                  onClick={handleConfirmPayment}
                  disabled={isProcessingPay || (paymentMethod !== 'card' && isOtpSent === false)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black px-6 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 transition-transform disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <span>{isProcessingPay ? 'Sécurisation en cours...' : `Confirmer le paiement de ${formatFC(totalAmount)}`}</span>
                  <ShieldCheck className="w-4.5 h-4.5 text-amber-400" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS INVOICE RECEIPT DISPLAY */}
          {step === 4 && finalOrder && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6 text-left" id="invoice-receipt">
              <div className="text-center">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-2" />
                <h3 className="font-extrabold text-slate-900 text-lg uppercase tracking-tight">Commande validée avec succès !</h3>
                <p className="text-xs text-slate-500 mt-1 font-bold">
                  Votre paiement par <span className="font-black text-indigo-600 uppercase font-mono">{finalOrder.paymentMethod}</span> a été reçu de manière sécurisée.
                </p>
              </div>

              {/* INVOICE DESIGN */}
              <div className="border border-slate-200 rounded-xl p-5 space-y-4 bg-slate-50/50" id="invoice-sheet">
                <div className="flex justify-between border-b border-slate-200 pb-3">
                  <div>
                    <span className="block font-black text-xs text-indigo-600 uppercase tracking-wider">DUNYA MARKETPLACE</span>
                    <span className="text-[10px] text-slate-400 font-mono font-bold">KINSHASA, RD CONGO &bull; (+243) 830 969 818</span>
                  </div>
                  <div className="text-right">
                    <span className="block font-black text-xs text-slate-900 uppercase tracking-tight">{finalOrder.id}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-bold">Date: {finalOrder.date}</span>
                  </div>
                </div>

                <div className="text-xs space-y-1">
                  <span className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Destinataire :</span>
                  <div className="font-extrabold text-slate-900">{finalOrder.shippingAddress?.fullName || fullName}</div>
                  <div className="text-slate-600 font-bold">Téléphone: {finalOrder.shippingAddress?.phone || phone}</div>
                  <div className="text-slate-600 font-bold">Adresse: {finalOrder.shippingAddress?.address || address}, {finalOrder.shippingAddress?.city || city}, RD Congo</div>
                </div>

                <div className="border-t border-slate-200 pt-3">
                  <span className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">Détails de commande :</span>
                  <div className="space-y-2">
                    {finalOrder.items.map((it, i) => (
                      <div key={i} className="flex justify-between text-xs font-bold">
                        <span className="text-slate-600">{it.product.name} <span className="font-mono text-slate-400 font-normal">(x{it.quantity})</span></span>
                        <span className="text-slate-900 font-mono font-black">{formatFC(it.product.price * it.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-3 flex flex-col gap-1.5 text-xs">
                  <div className="flex justify-between font-bold text-slate-500">
                    <span>Sous-total</span>
                    <span className="font-mono">{formatFC(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-slate-500">
                    <span>Frais de port ({finalOrder.shippingAddress?.city || city})</span>
                    <span className="font-mono">{formatFC(shippingCost)}</span>
                  </div>
                  <div className="flex justify-between font-black text-slate-900 text-sm border-t border-dashed border-slate-200 pt-1.5">
                    <span>TOTAL PAYÉ (FC)</span>
                    <span className="text-indigo-600 font-mono">{formatFC(finalOrder.totalAmount)}</span>
                  </div>
                </div>
              </div>

              {/* Action row printable */}
              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-black px-4 py-2 rounded-xl transition-all cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-indigo-600" />
                  <span>Imprimer la facture</span>
                </button>
                <button
                  onClick={onBackToShop}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black px-5 py-2 rounded-xl cursor-pointer"
                >
                  Retourner à la boutique
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: PRICE SUMMARY OVERVIEW PANEL (For Steps 1, 2, 3) */}
        {step < 4 && (
          <div className="space-y-6 text-left" id="right-summary-panel">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider pb-2 border-b border-slate-100">
                Résumé du Panier
              </h3>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between font-bold text-slate-500">
                  <span>Articles ({cart.length})</span>
                  <span className="font-mono">{formatFC(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-500">
                  <span>Frais de port ({city})</span>
                  <span className="font-mono">{formatFC(shippingCost)}</span>
                </div>
                <div className="border-t border-slate-100 pt-3.5 flex justify-between font-black text-slate-900 text-sm">
                  <span>TOTAL À PAYER</span>
                  <span className="text-indigo-600 font-mono">{formatFC(totalAmount)}</span>
                </div>
              </div>

              <div className="bg-indigo-50/50 p-3 rounded-xl text-[10.5px] text-indigo-900 leading-relaxed font-bold border border-indigo-100 flex gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <span>
                  Nos emballages sont éco-responsables et recyclables. Livraison gérée de manière éthique en partenariat avec les transporteurs locaux.
                </span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
