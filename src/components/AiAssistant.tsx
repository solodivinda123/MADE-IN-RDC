/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  X, HelpCircle, Send, Sparkles, MessageSquare, 
  RefreshCw, ArrowRight, BookOpen, ShoppingCart
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { simulateChat } from '../lib/aiSimulator';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AiAssistant({ isOpen, onClose }: AiAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Bonjour ! Je suis **Dunya AI**, votre guide virtuel et ambassadeur pour la boutique **Made in RD Congo**. 🇨🇩\n\nJe suis ici pour vous faire découvrir les richesses de nos terres : de notre délicieux café Arabica du Kivu à nos magnifiques masques d'art Chokwe ou notre authentique sauce Moambé.\n\nComment puis-je vous aider aujourd'hui ? Je peux vous conseiller des produits, vous donner des recettes locales ou vous parler de nos coopératives !"
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
 
  // Suggested quick prompts
  const quickPrompts = [
    { label: "🍲 Secret de la sauce Moambé", text: "Comment prépare-t-on la sauce Moambé (Mwamba) traditionnelle de la RDC ?" },
    { label: "☕ Arômes du Café du Kivu", text: "Quelles sont les particularités aromatiques et les conseils de préparation du Café Arabica du Kivu ?" },
    { label: "🥑 Bienfaits de l'huile d'Avocat", text: "Quels sont les bienfaits et utilisations cosmétiques de l'huile d'avocat vierge de Goma ?" },
    { label: "👗 Mode en Liputa & Wax", text: "Parle-moi des articles de mode couture faits en pagne Liputa et Wax à Kinshasa" }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;
    
    const userMsg = textToSend.trim();
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      // Simulate an AI typing delay for polished UI pacing
      await new Promise(resolve => setTimeout(resolve, 700));
      const textResult = simulateChat(userMsg, messages);
      setMessages(prev => [...prev, { role: 'assistant', content: textResult }]);
    } catch (error) {
      console.error("Dunya AI error:", error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Désolé, une petite erreur s'est produite. Pouvez-vous réessayer ?" 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: "Discussion réinitialisée ! Comment puis-je vous aider à découvrir la RD Congo aujourd'hui ?"
      }
    ]);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-y-0 right-0 w-full sm:w-[440px] bg-white shadow-2xl z-50 flex flex-col border-l border-slate-200 animate-slideOver"
      id="ai-assistant-drawer"
    >
      {/* Drawer Header */}
      <div className="bg-slate-950 text-white px-5 py-4 flex items-center justify-between border-b border-slate-800 shrink-0" id="assistant-header">
        <div className="flex items-center gap-2.5">
          <div className="w-8.5 h-8.5 rounded-xl bg-slate-800 flex items-center justify-center text-amber-400 animate-pulse">
            <Sparkles className="w-5 h-5 fill-current" />
          </div>
          <div className="text-left">
            <h3 className="font-extrabold text-sm uppercase tracking-wider">Dunya AI Assistant</h3>
            <span className="text-[9px] text-amber-400 uppercase tracking-widest font-bold font-mono">Garant d&apos;authenticité</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button 
            onClick={handleResetChat}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            title="Reset discussion"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button 
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Drawer Messages Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-[#F8FAFC] scrollbar-thin" id="messages-container">
        {messages.map((msg, idx) => (
          <div 
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-xs text-left ${
                msg.role === 'user'
                  ? 'bg-slate-900 text-white rounded-br-xs'
                  : 'bg-white text-slate-900 rounded-bl-xs border border-slate-200'
              }`}
            >
              <div className="markdown-body">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 text-slate-400 rounded-2xl rounded-bl-xs px-4 py-3 text-xs flex items-center gap-2 shadow-xs text-left">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce [animation-delay:0.4s]"></span>
              </span>
              <span className="font-semibold text-slate-400">Dunya AI réfléchit...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts Footer (only show when conversation is minimal/empty) */}
      {messages.length <= 2 && !isLoading && (
        <div className="px-5 py-3.5 bg-white border-t border-slate-100 shrink-0 text-left" id="quick-prompts-container">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Suggestions rapides :</span>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(p.text)}
                className="bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200 hover:border-indigo-200 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-slate-700 text-left transition-all max-w-full truncate cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form Footer */}
      <div className="p-4 bg-white border-t border-slate-200 shrink-0" id="input-footer">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }}
          className="relative"
        >
          <input
            type="text"
            placeholder="Posez une question sur nos produits congolais..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-600 rounded-xl pl-4 pr-12 py-3 text-xs outline-hidden text-slate-900 placeholder-slate-400 focus:ring-1 focus:ring-indigo-600"
            id="chat-input"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="absolute right-2.5 top-2 p-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            id="send-chat-btn"
          >
            <Send className="w-4 h-4 text-amber-400" />
          </button>
        </form>
        <div className="text-[10px] text-slate-400 text-center mt-2.5 font-bold flex items-center justify-center gap-1.5">
          <span>Généré de manière sécurisée par Gemini 1.5 Flash</span>
        </div>
      </div>
    </div>
  );
}
