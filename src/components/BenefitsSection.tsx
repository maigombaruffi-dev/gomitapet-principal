/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, HelpingHand, Award, CheckCircle } from 'lucide-react';

export default function BenefitsSection() {
  const cards = [
    {
      icon: '✨',
      title: 'Resultados visíveis em até 7 dias',
      description: 'Nossa goma age de dentro para fora desinflamando a derme. A vontade incômoda de coçar e lamber as patinhas cessa já na primeira semana de uso.',
      color: 'bg-emerald-50 border-emerald-100',
      iconBg: 'bg-emerald-100 text-emerald-800'
    },
    {
      icon: '🧬',
      title: 'Fórmula veterinária precisa',
      description: 'Dose diária exata de Colágeno Hidrolisado, Minerais Quelatados, Biotina Concentrada e Ômega 3. Sem adivinhar dosagem ou misturar pós na ração.',
      color: 'bg-orange-50 border-orange-100',
      iconBg: 'bg-orange-100 text-orange-800'
    },
    {
      icon: '🥩',
      title: 'Sabor Carne que eles amam',
      description: 'Chega de brigas para enfiar comprimidos goela abaixo. Nossas gomas têm sabor carne natural de altíssima aceitação (98% dos cães comem voluntariamente).',
      color: 'bg-yellow-50/60 border-yellow-100',
      iconBg: 'bg-yellow-100 text-yellow-800'
    }
  ];

  return (
    <section 
      id="benefits-section" 
      className="bg-[#FFFDF9]/65 py-16 md:py-24 border-t border-b border-orange-100/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Sub-badge e cabeçalho */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wide mb-4 shadow-sm border border-emerald-250">
            <HelpingHand className="w-3.5 h-3.5 text-emerald-600" />
            A solução definitiva
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            Descubra o Poder da <span className="text-orange-500">Goma Probiótica</span> GomitaPet
          </h2>
          <p className="text-slate-650 max-w-2xl mx-auto leading-relaxed">
            Esqueça medicamentos pesados com efeitos colaterais. Uma receita natural de gomas é o que separa o seu pet de uma pelagem radiante e uma saúde de ferro.
          </p>
        </div>

        {/* Bento Grid dos 3 pilares */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div 
              key={idx}
              className={`bg-white rounded-[2.5rem] p-8 border-2 ${card.color} hover:shadow-xl hover:scale-105 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                <div className={`w-14 h-14 ${card.iconBg} rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm`}>
                  {card.icon}
                </div>
                <h3 className="text-xl font-black text-slate-950 mb-3 leading-snug">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider">
                <CheckCircle className="w-4 h-4 text-emerald-600" /> Ativo Cientificamente Comprovado
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
