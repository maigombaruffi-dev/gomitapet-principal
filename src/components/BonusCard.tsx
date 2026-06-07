/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Gift, BookOpen, Star } from 'lucide-react';

export default function BonusCard() {
  return (
    <section id="bonus-section" className="bg-transparent py-12 px-4 border-b border-orange-100/30">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-[2.5rem] border-2 border-dashed border-orange-300 overflow-hidden shadow-xl hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-8 p-6 md:p-8">
          
          {/* Lado Esquerdo - Mockup e Imagem */}
          <div className="md:col-span-4 flex items-center justify-center relative">
            <div className="relative w-full aspect-[4/3] md:aspect-square rounded-2xl overflow-hidden shadow-md">
              <img
                loading="lazy"
                src="https://i.postimg.cc/PfS8Sn88/foto-de-um-cachorro-comendo-202606022227.jpg"
                alt="Cão comendo sorvete natural"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-2.5 left-2.5 bg-orange-600 text-white font-black text-[10px] px-2.5 py-1 rounded-full uppercase flex items-center gap-1 shadow-sm">
                <Gift className="w-3.5 h-3.5 fill-white" /> Bônus Digital
              </span>
            </div>
          </div>

          {/* Lado Direito - Oferta e explicação */}
          <div className="md:col-span-8 flex flex-col justify-center">
            <span className="text-xs font-black uppercase tracking-widest text-orange-650 mb-2 inline-flex items-center gap-1">
              🎁 OFERTA ESPECIAL DE HOJE
            </span>
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mb-4 leading-tight">
              Guia de Receitas &amp; Sorvetes Naturais Caninos 🍦
            </h3>
            
            <p className="text-sm text-slate-600 leading-relaxed mb-6 font-semibold">
              Ao adquirir a receita do GomitaPet hoje, você obtém acesso imediato e gratuito ao nosso best-seller digital: 
              <b> 12 receitas de sorvetes naturais e petiscos hidratantes saudáveis</b> para refrescar seu cachorro, combater o calor e nutrir sua pele de forma 100% segura, livre de açúcar e lactose.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[#FFFDF9] border border-orange-100 p-4 rounded-2xl shadow-sm">
              <div>
                <span className="text-xs text-slate-400 line-through block font-bold">Preço normal: $19,00 USD</span>
                <span className="text-sm font-black uppercase tracking-wider text-emerald-800">Para você hoje: GRATUITO</span>
              </div>
              <div className="h-px sm:h-8 w-full sm:w-px bg-orange-100/50" />
              <div className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                *O livro digital será enviado diretamente em formato PDF para o seu WhatsApp e E-mail imediatamente após a aprovação do seu pedido.
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
