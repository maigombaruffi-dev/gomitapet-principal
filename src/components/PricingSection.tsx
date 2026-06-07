/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Truck, Sparkles, Check, Flame, CreditCard, Lock } from 'lucide-react';

export default function PricingSection() {
  // Countdown do estoque e tempo
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 14, seconds: 54 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else {
          return { hours: 0, minutes: 14, seconds: 59 }; // Reseta pra 15 minutos se chegar a zero
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTwoDigits = (num: number) => num.toString().padStart(2, '0');

  return (
    <section 
      id="pricing-section" 
      className="bg-transparent py-14 px-4 scroll-mt-6"
    >
      <div className="max-w-4xl mx-auto">
        
        {/* Cabeçalho */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-950 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-4 border border-orange-200/50 shadow-sm">
            <Lock className="w-3.5 h-3.5 text-orange-600" />
            Acesso Imediato Vitalício
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Obtenha a Receita Completa Hoje
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed font-bold">
            Receba o guia passo a passo, as medidas exatas e todos os bônus exclusivos para preparar as melhores gomas terapêuticas em casa.
          </p>
        </div>

        {/* Timer de Countdown de Disponibilidade */}
        <div className="max-w-xl mx-auto mb-10 bg-red-50 border border-red-100 rounded-3xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <Flame className="w-5 h-5 text-red-600 animate-bounce fill-red-200" />
            <div>
              <p className="text-xs font-extrabold text-red-950 uppercase tracking-wide">Atenção Especial!</p>
              <p className="text-[11px] text-red-700 font-semibold">Este desconto expira em poucos minutos.</p>
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            <span className="text-[10px] uppercase font-black text-red-800 mr-1.5 font-sans">O desconto expira em:</span>
            <div className="font-mono bg-red-600 text-white font-bold text-sm px-2.5 py-1 rounded-lg shadow-sm">
              {formatTwoDigits(timeLeft.hours)}
            </div>
            <span className="text-red-600 font-bold">:</span>
            <div className="font-mono bg-red-600 text-white font-bold text-sm px-2.5 py-1 rounded-lg shadow-sm">
              {formatTwoDigits(timeLeft.minutes)}
            </div>
            <span className="text-red-600 font-bold">:</span>
            <div className="font-mono bg-red-600 text-white font-bold text-sm px-2.5 py-1 rounded-lg shadow-sm">
              {formatTwoDigits(timeLeft.seconds)}
            </div>
          </div>
        </div>

        {/* Único Cartão de Oferta (Substitui os Kits Antigos) */}
        <div className="bg-white rounded-[2.5rem] border-3 border-orange-500 shadow-2xl p-6 md:p-10 max-w-2xl mx-auto relative overflow-hidden mb-12">
          
          {/* Badge de Destaque */}
          <span className="absolute -top-1 right-[-45px] bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest px-12 py-2 rotate-45 shadow-sm">
            OFERTA HOJE
          </span>

          <div className="mb-6">
            <span className="bg-emerald-100 text-emerald-850 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
              Receita Digital + Bônus Acesso Vitalício
            </span>
            <h3 className="text-2xl md:text-3.5xl font-black text-slate-950 tracking-tight mt-3 mb-2">
              Receita GomitaPet Premium
            </h3>
            <p className="text-xs md:text-sm text-slate-500 font-semibold">
              O método passo a passo mais recomendado por tutores para devolver a paz ao seu cachorro.
            </p>
          </div>

          {/* O que está incluso */}
          <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-4 md:p-6 mb-8 space-y-3.5">
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">O que você vai receber hoje?</p>
            
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-xs md:text-sm text-slate-800 font-semibold">
                <b>Guia Passo a Passo GomitaPet</b>: Medidas ideais, preparação caseira guiada e dose exata.
              </p>
            </div>
            
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-xs md:text-sm text-slate-800 font-semibold">
                <b>Bônus #1: Manual de Sorvetes Naturais</b> e Petiscos Hidratantes Exclusivos.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-xs md:text-sm text-slate-800 font-semibold">
                <b>Atualizações vitalícias</b> sem cobranças extras ou assinaturas mensais.
              </p>
            </div>
          </div>

          {/* Área de Preço */}
          <div className="mb-8 border-t border-b border-orange-100/50 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-400 line-through font-semibold">Preço normal: $97,00 USD</p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-black text-slate-900">$</span>
                <span className="text-4xl md:text-5.5.xl font-black text-slate-950 tracking-tight">14,90</span>
                <span className="text-lg font-black text-slate-650">USD</span>
                <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md ml-2">PAGAMENTO ÚNICO</span>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <span className="text-xs font-bold text-slate-500 block">Acesso Instantâneo</span>
              <span className="text-[10px] font-black text-emerald-850 uppercase bg-emerald-100 py-1 px-2.5 rounded-full mt-1.5 inline-block tracking-wider">
                Economize mais de 80%
              </span>
            </div>
          </div>

          {/* Botão de Checkout */}
          <div>
            <a 
              id="begin_checkout"
              name="begin_checkout"
              href="https://pay.hotmart.com/H106052200U?checkoutMode=10"
              className="w-full py-4.5 px-4 rounded-2xl bg-orange-500 hover:bg-orange-600 hover:scale-[1.02] active:scale-98 text-white font-black text-base uppercase tracking-wider inline-flex items-center justify-center gap-2.5 shadow-xl shadow-orange-500/25 transition-all duration-300 cursor-pointer text-center"
            >
              Comprar a Receita e Bônus Agora! →
            </a>
            <p className="text-center text-[10px] text-slate-400 mt-4.5 font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 flex-wrap">
              <span>🔒 Transação Criptografada SSL</span>
              <span>•</span>
              <span>⚡ Envio Digital Instantâneo</span>
            </p>
          </div>

        </div>

        {/* Embedded Dynamic Success Notification Drawer */}
        <div id="checkout-success-banner" className="hidden max-w-xl mx-auto mb-12 p-6 bg-slate-900 border border-slate-800 text-white rounded-3xl shadow-2xl relative overflow-hidden animate-fade-in">
          <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/20 rounded-full blur-2xl pointer-events-none"></div>
          <div className="flex items-start gap-4">
            <div className="bg-orange-500 p-3 rounded-2xl text-white">
              <Sparkles className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h4 className="font-black text-base text-white tracking-tight uppercase">Redirecionando para o Pagamento Seguro!</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Excelente escolha! Você receberá os PDFs e instruções imediatamente no seu E-mail e WhatsApp.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">Estabelecendo Conexão de Alta Segurança SSL...</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
