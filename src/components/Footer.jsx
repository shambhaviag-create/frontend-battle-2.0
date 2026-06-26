import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-oceanic text-arctic py-12 px-4 border-t border-mystic/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <img src="/svgs/cube-16-solid.svg" alt="AI Platform Logo" className="w-6 h-6 filter invert" />
          <span className="font-mono font-bold text-lg tracking-tighter">AI.Auto</span>
        </div>
        
        <p className="text-mystic/60 text-sm font-sans text-center md:text-left">
          &copy; {new Date().getFullYear()} AI.Auto Platform. Built for architectural integrity.
        </p>
        
        <div className="flex gap-6">
          <a href="#" className="text-mystic hover:text-white transition-colors duration-150" aria-label="Twitter">
            <img src="/svgs/link.svg" alt="" aria-hidden="true" className="w-5 h-5 filter invert opacity-60 hover:opacity-100 transition-opacity duration-150" />
          </a>
          <a href="#" className="text-mystic hover:text-white transition-colors duration-150" aria-label="GitHub">
            <img src="/svgs/link-solid.svg" alt="" aria-hidden="true" className="w-5 h-5 filter invert opacity-60 hover:opacity-100 transition-opacity duration-150" />
          </a>
        </div>
      </div>
    </footer>
  );
}
