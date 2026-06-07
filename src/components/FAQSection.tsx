/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQItem } from '../types';

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const faqs: FAQItem[] = [
    {
      id: 'faq-1',
      question: 'O que é GomitaPet?',
      answer: 'GomitaPet é o guia e receita do primeiro suplemento vitamínico e probiótico em formato de gomas altamente saborosas para preparar em casa de forma fácil e econômica. Ele ensina como combinar e preparar doses ideais de ingredientes naturais para combater a coceira, alergias, queda de pelo e restabelecer a saúde do seu pet de dentro para fora.'
    },
    {
      id: 'faq-2',
      question: 'Como devo oferecer GomitaPet ao meu cachorro?',
      answer: 'É extremamente fácil! Basta prepará-las seguindo as instruções e oferecer 1 goma deliciosa por dia como se fosse um prêmio ou petisco comum. Como tem um sabor natural delicioso que eles adoram, ele comerá seu suplemento feliz e sem lutar, eliminando o estresse dos comprimidos.'
    },
    {
      id: 'faq-3',
      question: 'A partir de que idade meu pet pode consumir?',
      answer: 'As receitas das gomas GomitaPet são recomendadas para cães de todas as raças, tamanhos e idades a partir dos 3 meses de vida, que é quando já podem mastigar e desfrutar de petiscos macios normalmente.'
    },
    {
      id: 'faq-4',
      question: 'GomitaPet tem contraindicações ou efeitos colaterais?',
      answer: 'Não, de forma alguma. Sendo receitas preparadas por você com ingredientes 100% naturais, você garante que estejam livres de conservantes químicos, corantes artificiais e fármacos agressivos. É uma alternativa holística saudável e totalmente segura.'
    },
    {
      id: 'faq-5',
      question: 'Meu pet é muito seletivo para comer. Ele vai aceitar as gomas?',
      answer: 'Totalmente! No guia, incluímos truques infalíveis de saborização natural com caldos ou ingredientes super apetitosos que encantam até os cães mais exigentes. A taxa de aceitação dessas gomas caseiras ultrapassa 98%.'
    },
    {
      id: 'faq-6',
      question: 'As gomas podem fazer meu cachorro ganhar peso?',
      answer: 'Não, sob nenhuma circunstância. Nossas fórmulas são projetadas para serem baixas em calorias, livres de açúcares refinados, amidos pesados ou farinhas processadas. É um complemento preventivo muito leve e nutritivo.'
    },
    {
      id: 'faq-7',
      question: 'Como funciona a garantia de 30 dias?',
      answer: 'É livre de riscos! Confiamos tanto na eficácia deste método natural que oferecemos 30 dias de garantia. Se você seguir as receitas e não notar uma melhora real na coceira, brilho da pelagem ou vitalidade do seu cachorro, envie-nos um e-mail ou WhatsApp e devolveremos 100% do seu dinheiro imediatamente.'
    },
    {
      id: 'faq-8',
      question: 'Como recebo minha receita e os bônus?',
      answer: 'O envio é 100% imediato, digital e ecológico. Logo após a confirmação do seu pagamento, será enviado um e--mail automático e uma mensagem direta no WhatsApp com os links de download para o guia definitivo do GomitaPet e todos os seus bônus especiais. Você poderá começar a prepará-las hoje mesmo do seu celular, tablet ou computador!'
    }
  ];

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq-section" className="bg-transparent py-20 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* Título FAQ */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-950 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wide mb-3 shadow-sm border border-orange-250">
            <HelpCircle className="w-3.5 h-3.5 text-orange-600 animate-pulse" /> Dúvidas frequentes
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Perguntas Frequentes
          </h2>
          <p className="text-[10px] text-slate-400 mt-2 uppercase font-black tracking-wider">Clique na pergunta para ver a resposta detalhada</p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id}
                className={`bg-white rounded-[1.5rem] border overflow-hidden tracking-tight transition-all duration-300 ${
                  isOpen 
                    ? 'border-orange-500 shadow-xl shadow-orange-550/10' 
                    : 'border-slate-100 shadow-sm hover:border-orange-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(faq.id)}
                  className={`w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-extrabold text-sm md:text-base transition-colors cursor-pointer ${
                    isOpen ? 'text-orange-600' : 'text-slate-900 hover:text-orange-500'
                  }`}
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 font-bold transition-transform duration-300 flex-shrink-0 ${
                    isOpen ? 'rotate-180 text-orange-550' : ''
                  }`} />
                </button>

                {/* Painel expansível */}
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-72 border-t border-orange-100/30' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 py-5 text-xs md:text-sm text-slate-600 leading-relaxed font-semibold bg-[#FFFDF9]/65">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
