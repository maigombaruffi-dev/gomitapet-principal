/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Check, ShieldAlert, BadgeInfo } from 'lucide-react';
import BeforeAfterCarousel from './BeforeAfterCarousel';

export default function ComparisonSection() {
  const symptoms = [
    { text: 'Coceira incansável que faz o seu pet lamber as patas e morder as pernas até sangrar.' },
    { text: 'Queda de pelo absurda que deixa a casa cheia e cria falhas dolorosas na pele do pet.' },
    { text: 'Pele avermelhada, quente, com feridas constantes e presença frequente de dermatites.' },
    { text: 'Orelhas muito avermelhadas e propensas a otites crônicas que causam desconforto extremo.' },
    { text: 'Falta de disposição, olhar tristonho e preguiça incomum para correr ou brincar.' },
    { text: 'Problemas digestivos frequentes, fezes amolecidas, mau hálito e muitos gases com odor forte.' },
  ];

  return (
    <section 
      id="comparison-section" 
      className="bg-white py-16 md:py-24 border-t border-gray-100"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Badge e Título */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-emerald-200/80 shadow-xs">
            <Check className="w-4 h-4 text-emerald-600" />
            depoimentos reais
          </span>
          <h2 className="tracking-tight text-slate-950 leading-tight mb-6">
            <span className="text-4xl sm:text-6xl md:text-7xl lg:text-[4.5rem] font-black block tracking-tight text-slate-950 mb-2">
              Veja a Transformação
            </span>
            <span className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-700 block mb-3">
              na pele, pelos e alergias dos pets,
            </span>
            <span className="text-2xl sm:text-4xl md:text-5xl font-black text-orange-500 block">
              antes e depois do GomitaPet
            </span>
          </h2>

        </div>

        {/* Carrossel de Antes e Depois (5 Fotos, 2 Segundos) */}
        <BeforeAfterCarousel />

        {/* Botão de Compra no Carrossel (Mesmo estilo da primeira dobra) */}
        <div className="text-center mb-16">
          <a
            href="https://pay.hotmart.com/H106052200U?checkoutMode=10"
            className="group relative w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-black text-base md:text-lg px-8 py-4.5 rounded-2xl shadow-xl shadow-orange-500/35 hover:scale-[1.03] active:scale-98 transition-all duration-200 inline-flex items-center justify-center gap-3 cursor-pointer"
          >
            GARANTIR MINHA RECEITA E BÔNUS COM DESCONTO
            <span className="group-hover:translate-x-1.5 transition-transform font-bold">→</span>
          </a>
        </div>

        {/* Tabela de Sintomas Checklist */}
        <div className="bg-white/85 backdrop-blur-sm rounded-[2.5rem] p-5 md:p-8 border border-orange-100 shadow-lg">
          <div className="text-center mb-6">
            <h3 className="text-lg md:text-2xl font-black text-slate-950 tracking-tight">
              Seu cão apresenta algum destes sinais?
            </h3>
          </div>

          <div className="flex flex-col gap-3 max-w-2xl mx-auto">
            {symptoms.map((symptom, idx) => (
              <div 
                key={idx}
                className="flex items-start gap-3 bg-slate-50/60 hover:bg-slate-50 p-3 rounded-xl border border-gray-100 transition-all"
              >
                <div className="bg-red-50 p-1 rounded-lg text-red-500 shrink-0 mt-0.5">
                  <X className="w-3.5 h-3.5" />
                </div>
                <p className="text-xs md:text-sm text-slate-800 leading-relaxed font-semibold">
                  {symptom.text}
                </p>
              </div>
            ))}
          </div>

          {/* Chamada para Ação no fim do sintoma */}
          <div className="mt-8 text-center border-t border-orange-100 pt-6">
            <span className="inline-flex items-center gap-1.5 bg-orange-100/40 border border-orange-200 text-slate-800 px-6 py-3 rounded-xl text-xs md:text-sm font-bold tracking-wide uppercase">
              💡 Atenção Tutores
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
