/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';

interface CarouselItem {
  id: number;
  dogName: string;
  breed: string;
  beforeDesc: string;
  afterDesc: string;
  timeframe: string;
  symptomType: string;
  combinedImg: string;
}

export default function BeforeAfterCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides: CarouselItem[] = [
    {
      id: 1,
      dogName: "Tobias",
      breed: "4 años",
      beforeDesc: "Coceira intensa e frequente nas costas. Perda severa de pelos e falhas avermelhadas na pele causada por dermatite.",
      afterDesc: "Pelos 100% regenerados, volumosos, macios e sem nenhuma coceira após a primeira semana com as gomas.",
      timeframe: "Resultado em 14 dias",
      symptomType: "Dermatite Atópica & Falhas",
      combinedImg: "https://i.postimg.cc/DZ4NtHGS/1.png"
    },
    {
      id: 2,
      dogName: "Mel",
      breed: "3 años",
      beforeDesc: "Lambedura constante nas patas traseiras deixando as almofadinhas inflamadas. Alergias e coceira emocional.",
      afterDesc: "Imunidade cutânea restaurada! Parou de lamber as patas por completo e ganhou energia de sobra.",
      timeframe: "Resultado em 7 dias",
      symptomType: "Lambedura nas Patas",
      combinedImg: "https://i.postimg.cc/Jz721GXP/2.png"
    },
    {
      id: 3,
      dogName: "Thor",
      breed: "2 años",
      beforeDesc: "Dermatite de dobra no focinho e pescoço com odor forte. Pele irritada, descamando e inflamada por alergia alimentar.",
      afterDesc: "Pele limpa, sem cheiro forte, totalmente cicatrizada e com brilho natural fantástico.",
      timeframe: "Resultado em 21 dias",
      symptomType: "Alergia Alimentar & Odor",
      combinedImg: "https://i.postimg.cc/43m29qBv/3.png"
    },
    {
      id: 4,
      dogName: "Luna",
      breed: "5 años",
      beforeDesc: "Pelos quebradiços, opacos e caídos por toda a casa. Pelagem rala e sem vida.",
      afterDesc: "Super dose de biotina e colágeno! Pelagem extremamente volumosa, brilhosa, sedosa e forte.",
      timeframe: "Resultado em 18 dias",
      symptomType: "Queda Brutal de Pelos",
      combinedImg: "https://i.postimg.cc/CKXPH7QX/4.png"
    },
    {
      id: 5,
      dogName: "Fred",
      breed: "6 años",
      beforeDesc: "Descamação na pele, machucados nas orelhas e baixa imunidade. Cãozinho desanimado e se coçando.",
      afterDesc: "Pele renovada com probióticos e ômega-3. Pelagem forte, ativação imunológica total e muita alegria.",
      timeframe: "Resultado em 10 dias",
      symptomType: "Feridas Cutâneas & Desânimo",
      combinedImg: "https://i.postimg.cc/D0KxRZFQ/5.png"
    }
  ];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) * 1 < slides.length ? prev + 1 : 0);
    }, 2000); // exactly every 2 seconds

    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) * 1 < slides.length ? prev + 1 : 0);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1) >= 0 ? prev - 1 : slides.length - 1);
  };

  const activeSlide = slides[currentIndex];

  return (
    <div 
      className="relative max-w-4xl mx-auto w-full mb-12"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Container Principal do Caso de Sucesso */}
      <div className="flex flex-col gap-6 relative bg-slate-50/50 p-4 md:p-6 rounded-[2.5rem] border border-orange-100">
        
        {/* Foto de Antes e Depois Juntos */}
        <div className="relative w-full aspect-square sm:aspect-[16/11] md:aspect-[16/10] rounded-3xl overflow-hidden shadow-md border border-orange-100/50">
          <img 
            loading="lazy"
            src={activeSlide.combinedImg} 
            alt="Antes e Depois GomitaPet"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Overlay indicando que as fotos são reais */}
          <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white font-black text-[9px] md:text-xs px-3 py-1.5 rounded-full uppercase tracking-wider">
            ✨ Caso Real: {activeSlide.dogName}
          </div>
        </div>

      </div>

      {/* Identificação do Pet Secundária (Em Segundo Plano) */}
      <div className="text-center mt-3 mb-4 px-4">
        <p className="text-xs md:text-sm text-slate-500 font-medium">
          📍 <span className="font-extrabold text-slate-600">{activeSlide.symptomType}</span> • {activeSlide.breed} • <span className="text-emerald-600 font-extrabold">{activeSlide.timeframe}</span>
        </p>
      </div>

      {/* Controles de Navegação do Carrossel */}
      <div className="flex justify-between items-center mt-5 px-2">
        <button 
          onClick={handlePrev}
          className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center shadow-lg active:scale-90 duration-150 cursor-pointer"
          aria-label="Anterior"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        {/* Indicadores de bolinha */}
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-350 cursor-pointer ${
                currentIndex === idx ? 'w-8 bg-orange-500' : 'w-2.5 bg-slate-200'
              }`}
              aria-label={`Ir para slide ${idx + 1}`}
            />
          ))}
        </div>

        <button 
          onClick={handleNext}
          className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center shadow-lg active:scale-90 duration-150 cursor-pointer"
          aria-label="Próximo"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Hover Info Tip */}
      <div className="text-center mt-2">
        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
          Passe o mouse por cima do carrossel para pausar a rotação
        </span>
      </div>
    </div>
  );
}
