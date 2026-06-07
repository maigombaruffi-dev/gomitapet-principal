/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from 'react';
import { ShieldCheck, CalendarRange, Undo2 } from 'lucide-react';

export default function GuaranteeBadge() {
  return (
    <section id="guarantee-section" className="bg-transparent py-16 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Caixa de garantia estendida de 65% de conversão */}
        <div className="bg-white rounded-[3rem] p-8 md:p-12 border-2 border-emerald-100 flex flex-col md:flex-row items-center gap-8 md:gap-12 relative overflow-hidden shadow-2xl">
          
          {/* Decoração sutil */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -z-10" />

          {/* Icone gigante da garantia */}
          <div className="flex-shrink-0 bg-emerald-100 p-6 rounded-[2.5rem] text-emerald-800 border-2 border-emerald-50 shadow-inner">
            <ShieldCheck className="w-16 h-16 stroke-[1.5]" />
          </div>

          {/* Texto explicativo */}
          <div className="flex-grow text-center md:text-left">
            <span className="text-[10px] bg-emerald-100/80 border border-emerald-200 text-emerald-850 px-3.5 py-1.5 rounded-full font-black uppercase tracking-wider mb-3 inline-block shadow-sm">
              GARANTIA DE SATISFAÇÃO DE 30 DIAS
            </span>
            <h3 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight mb-4 leading-tight">
              Teste sem riscos. Se o seu pet não melhorar, devolvemos 100%!
            </h3>
            <p className="text-xs md:text-sm text-slate-650 leading-relaxed mb-6 font-semibold">
              Confiamos tanto na eficácia do <b>GomitaPet</b> que oferecemos uma garantia blindada de 30 dias. Se em um mês você não notar uma melhora real na coceira e na pelagem do seu pet, envie-nos um e-mail ou WhatsApp e <b>devolveremos 100% do seu dinheiro</b> imediatamente, sem perguntas ou complicações.
            </p>

            <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <CalendarRange className="w-4 h-4 text-emerald-600" />
                30 dias para testar
              </div>
              <div className="hidden sm:block h-4 w-px bg-slate-200" />
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <Undo2 className="w-4 h-4 text-emerald-600" />
                Reembolso integral sem perguntas
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
