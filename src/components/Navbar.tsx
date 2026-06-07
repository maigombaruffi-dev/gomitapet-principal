/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Bone } from 'lucide-react';

export default function Navbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="relative z-20 px-6 md:px-12 py-6 flex items-center justify-between bg-[#FFF9F2]/60 backdrop-blur-md border-b border-orange-100/30 gap-4">
      {/* Brand logo container */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero-section')}>
        <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
          <Bone className="w-5 h-5 text-white" fill="currentColor" />
        </div>
        <span className="text-2xl font-black tracking-tighter text-slate-900 select-none">
          GOMITA<span className="text-orange-500">PET</span>
        </span>
      </div>
    </nav>
  );
}
