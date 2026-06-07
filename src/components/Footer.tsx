/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Lock, HeartHandshake } from 'lucide-react';

export default function Footer() {
  const scrollToPricing = () => {
    const el = document.getElementById('pricing-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="footer-section" className="bg-slate-950 text-slate-400 py-16 px-4 border-t border-slate-900">
      <div className="max-w-4xl mx-auto">
        
        {/* Bloco de Chamada Final (Bottom CTA) */}
        <div className="text-center pb-12 border-b border-slate-900">
          <span className="text-[10px] bg-orange-500/10 text-orange-400 px-3 py-1.5 rounded-full font-black uppercase tracking-wider mb-3 inline-block border border-orange-500/20">
            Decisão Crucial
          </span>
          
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-4 max-w-lg mx-auto leading-snug uppercase">
            A saúde e o bem-estar do seu cão dependem de sua escolha hoje.
          </h2>
          
          <p className="text-xs md:text-sm text-slate-400 mb-8 max-w-md mx-auto leading-relaxed font-semibold">
            Cada dia alimentando-o apenas com petiscos secos ou artificiais é um acúmulo de inflamações na barreira cutânea. Proporcione nutrição real agora.
          </p>

          <button
            onClick={scrollToPricing}
            className="bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-widest px-10 py-5 rounded-2xl shadow-xl shadow-orange-500/10 hover:scale-105 active:scale-95 duration-200 cursor-pointer"
          >
            Sim, quero a receita agora! →
          </button>
        </div>

        {/* Emblemas de Segurança */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-12 text-center md:text-left items-center border-b border-slate-900">
          
          {/* Col 1 - Texto e SSL */}
          <div className="space-y-2">
            <h4 className="text-sm font-black text-white tracking-tight uppercase">Ambiente 100% Criptografado</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              Suas transações e dados pessoais estão resguardados por criptografia de alta segurança SSL de 256 bits.
            </p>
          </div>

          {/* Col 2 - Selinhos de segurança */}
          <div className="flex justify-center md:justify-end gap-4 text-xs font-black uppercase tracking-wider text-slate-350">
            <div className="flex items-center gap-1.5 border border-slate-800 px-3 py-2 rounded-xl bg-slate-900/40">
              <Lock className="w-4 h-4 text-emerald-500" />
              <span>Compra Segura</span>
            </div>
            <div className="flex items-center gap-1.5 border border-slate-800 px-3 py-2 rounded-xl bg-slate-900/40">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Aprovado</span>
            </div>
          </div>

        </div>

        {/* Informações Regulamentares e Links de Rodapé */}
        <div className="pt-8 text-center md:text-left text-[10px] md:text-xs text-slate-500 space-y-4">
          <div className="flex justify-center md:justify-start gap-4 font-black flex-wrap text-slate-400 uppercase tracking-widest text-[10px]">
            <a href="#privacy" className="hover:text-white transition-colors">Políticas de Privacidade</a>
            <span>•</span>
            <a href="#terms" className="hover:text-white transition-colors">Termos e Condições</a>
            <span>•</span>
            <a href="#support" className="hover:text-white transition-colors">Falar com Especialista</a>
          </div>
          
          <p className="leading-relaxed font-medium">
            As informações contidas neste site têm caráter informativo e suplementar canino, não substituindo consultas clínicas, exames médicos periódicos e diagnósticos realizados por médicos veterinários formados. Os resultados podem variar de indivíduo para indivíduo dependendo da predisposição imunológica e do estágio clínico prévio do animal. Original GomitaPet® original fabricado sob rito das regulamentações aplicadas ao Ministério da Agricultura, Pecuária e Abastecimento (MAPA).
          </p>
          
          <p className="font-extrabold text-slate-400 mt-2">
            © 2026 GomitaPet. Todos os direitos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
}
