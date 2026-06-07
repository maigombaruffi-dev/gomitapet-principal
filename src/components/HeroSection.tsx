/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Star } from 'lucide-react';

const VturbPlayer = React.memo(() => {
  return (
    <div 
      className="w-full"
      dangerouslySetInnerHTML={{
        __html: '<vturb-smartplayer id="vid-6a20810410019d535183db60" style="display: block; margin: 0 auto; width: 100%; max-width: 100%; border-radius: 12px; overflow: hidden;"></vturb-smartplayer>'
      }}
    />
  );
}, () => true);

export default function HeroSection() {
  useEffect(() => {
    const scriptId = 'vturb-script-6a20810410019d535183db60';
    const loadScript = () => {
      if (!document.getElementById(scriptId)) {
        const s = document.createElement("script");
        s.id = scriptId;
        s.src = "https://scripts.converteai.net/0aa70406-b741-4ca5-ad93-b785c59d533e/players/6a20810410019d535183db60/v4/player.js";
        s.async = true;
        document.head.appendChild(s);
      }
    };

    const timer = setTimeout(loadScript, 6500);
    
    const handleInteraction = () => {
      loadScript();
      window.removeEventListener('scroll', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };

    window.addEventListener('scroll', handleInteraction, { once: true, passive: true });
    window.addEventListener('touchstart', handleInteraction, { once: true, passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
    };
  }, []);

  const scrollToPricing = () => {
    const element = document.getElementById('pricing-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero-section" 
      className="relative bg-transparent pt-4 pb-12 md:pt-12 md:pb-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Layout Principal Redesenhado - Duas Colunas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Coluna Texto (Esquerda) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Red Line (Headline) */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-black text-slate-900 tracking-tight leading-[1.1] mb-5">
              Seu cachorro não para de se <br className="hidden sm:inline" />
              <span className="text-orange-500">lamber e coçar?</span>
              <span className="text-slate-700 text-xl sm:text-3xl md:text-[2rem] lg:text-[2.25rem] font-extrabold block mt-3">
                Descubra a receita caseira...
              </span>
            </h1>
            
            {/* Sub Red Line (Sub-headline) */}
            <p className="text-base sm:text-lg text-slate-600 mb-6 max-w-2xl leading-relaxed font-semibold">
              Corte o ciclo da coceira e da lambedura em poucos dias. Uma receita simples e econômica para devolver o sono e a paz ao seu melhor amigo.
            </p>

            {/* Avaliações em Linha Compacta */}
            <div className="flex items-center gap-2.5 mb-6">
              <div className="flex -space-x-2">
                <img loading="lazy" className="w-7 h-7 rounded-full border border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=150" alt="Pet 1" referrerPolicy="no-referrer" />
                <img loading="lazy" className="w-7 h-7 rounded-full border border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=150" alt="Pet 2" referrerPolicy="no-referrer" />
                <img loading="lazy" className="w-7 h-7 rounded-full border border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1537151608828-ea2b117b6281?auto=format&fit=crop&q=80&w=150" alt="Pet 3" referrerPolicy="no-referrer" />
              </div>
              <div className="flex items-center gap-1 text-xs">
                <div className="flex text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                </div>
                <span className="font-extrabold text-slate-900">4.9/5</span>
                <span className="text-slate-400 font-bold ml-1">• +15.000 vidas salvas</span>
              </div>
            </div>

            {/* Botão de Compra Primário */}
            <a
              id="begin_checkout"
              name="begin_checkout"
              href="https://pay.hotmart.com/H106052200U?checkoutMode=10"
              className="group relative w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-black text-base md:text-lg px-8 py-4.5 rounded-2xl shadow-xl shadow-orange-500/35 hover:scale-[1.03] active:scale-98 transition-all duration-200 inline-flex items-center justify-center gap-3 cursor-pointer"
            >
              GARANTIR MINHA RECEITA E BÔNUS COM DESCONTO
              <span className="group-hover:translate-x-1.5 transition-transform font-bold">→</span>
            </a>


          </div>

          {/* Coluna Direita (VSL Video Player) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative w-full mt-4 lg:mt-0">
            
            {/* Live Counter Pill */}
            <div className="absolute -top-3 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1.5 z-20 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              ASSISTINDO AGORA: 412 TUTORES
            </div>

            {/* Video wrapper card */}
            <div className="relative w-full max-w-[400px] bg-transparent rounded-2xl shadow-xl overflow-hidden flex items-center justify-center">
              <VturbPlayer />
            </div>

            {/* Video shadow light element */}
            <div className="absolute -bottom-6 w-full max-w-[200px] h-6 bg-slate-900/40 rounded-full blur-xl -z-10 pointer-events-none"></div>
          </div>

        </div>

      </div>
    </section>
  );
}
