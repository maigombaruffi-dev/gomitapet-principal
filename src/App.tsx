/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense, lazy } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';

const ComparisonSection = lazy(() => import('./components/ComparisonSection'));
const BenefitsSection = lazy(() => import('./components/BenefitsSection'));
const PricingSection = lazy(() => import('./components/PricingSection'));
const BonusCard = lazy(() => import('./components/BonusCard'));
const GuaranteeBadge = lazy(() => import('./components/GuaranteeBadge'));
const FAQSection = lazy(() => import('./components/FAQSection'));
const Footer = lazy(() => import('./components/Footer'));
import { ArrowRight } from 'lucide-react';

export default function App() {
  const [showFloating, setShowFloating] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Exibe o botão se rolou mais de 300px, mas esconde se estiver próximo do final (no rodapé)
      if (scrollY > 300 && (scrollY + windowHeight < documentHeight - 750)) {
        setShowFloating(true);
      } else {
        setShowFloating(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToPricing = () => {
    const element = document.getElementById('pricing-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="landing-page" className="min-h-screen bg-[#FFF9F2] text-slate-900 font-sans antialiased overflow-x-hidden selection:bg-orange-500 selection:text-white relative">
      
      {/* 1. Background Decorative element blur blobs for the Immersive Look */}
      <div className="absolute top-[2200px] right-[-100px] w-[450px] h-[450px] bg-orange-200 rounded-full blur-[120px] opacity-25 pointer-events-none z-0"></div>
      <div className="absolute top-[3500px] left-[-100px] w-[350px] h-[350px] bg-amber-200 rounded-full blur-[90px] opacity-20 pointer-events-none z-0"></div>
      <div className="absolute bottom-[400px] right-[-150px] w-[500px] h-[500px] bg-sky-100 rounded-full blur-[120px] opacity-30 pointer-events-none z-0"></div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* 2. Top Bar de Anúncios com Countdown Dinâmico */}
        <AnnouncementBar />

        {/* 2.5 Premium Navbar */}
        <Navbar />

        <main className="flex-grow">
          {/* 3. Seção de Hero (Apresentação Principal) */}
          <HeroSection />

          <Suspense fallback={<div className="h-32 flex items-center justify-center text-slate-400">Carregando...</div>}>
            {/* 4. Seção Balanço / Crise / Problemática (Ração vs GomaPet + Checklist Clínico) */}
            <ComparisonSection />

            {/* 5. Conheça as Benefícios GomaPet (Três Cartelas de Bento-Grid) */}
            <BenefitsSection />

            {/* 7. A Grande Oferta (Kit de Potes Estrelando Maiores Descontos) */}
            <PricingSection />

            {/* 8. Sorvete de Brinde (O Ebook Inteiramente Grátis de Hoje) */}
            <BonusCard />

            {/* 10. Testemunhos / Garantia Física Real Avançada de 60 Dias */}
            <GuaranteeBadge />

            {/* 11. Seção Toggles de Accordion FAQ de Conversão */}
            <FAQSection />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          {/* 12. CTA do Rodapé Regulatório e Bandeiras Criptografadas */}
          <Footer />
        </Suspense>
      </div>

      {/* Botão Flutuante de Conversão */}
      <div 
        id="floating-cta-container"
        className={`fixed bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-50 transition-all duration-350 ease-out transform ${
          showFloating 
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' 
            : 'opacity-0 translate-y-8 scale-95 pointer-events-none'
        }`}
      >
        <a
          id="btn-floating-cta"
          href="https://pay.hotmart.com/H106052200U?checkoutMode=10"
          className="w-full sm:w-auto bg-emerald-600/75 hover:bg-emerald-600/90 active:scale-98 text-white font-black text-sm md:text-base px-6 py-3.5 rounded-full shadow-2xl shadow-emerald-600/30 border border-emerald-500/30 backdrop-blur-md flex items-center justify-center gap-2 transition-all duration-250 cursor-pointer"
        >
          Quero a receita agora!
          <ArrowRight className="w-4 h-4 animate-[pulse_1s_infinite]" />
        </a>
      </div>
    </div>
  );
}

