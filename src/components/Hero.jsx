import React from 'react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-screen text-center px-4 animate-fade-in" aria-label="Hero">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-mystic rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-pulse pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-forsythia rounded-full mix-blend-multiply filter blur-[120px] opacity-20 pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-dark text-xs font-mono text-arctic mb-8 shadow-sm">
          <span className="flex h-2 w-2 rounded-full bg-saffron animate-pulse"></span>
          Next-Gen AI Automation Platform
        </div>
        
        <h1 className="text-5xl md:text-7xl font-mono font-bold text-oceanic mb-6 leading-tight tracking-tight">
          Automate data with <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-oceanic to-nocturnal">
            architectural integrity.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-nocturnal/80 max-w-2xl mx-auto mb-10 font-sans">
          Build high-converting, responsive data pipelines in seconds. Experience engineering speed and precise motion choreography.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 bg-oceanic text-arctic rounded-xl font-medium text-lg hover:bg-nocturnal hover:shadow-xl hover:-translate-y-1 transition-all duration-200 ease-out flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-forsythia focus:ring-offset-2">
            Start Free Trial
            <img src="/svgs/arrow-trending-up.svg" alt="" className="w-5 h-5 filter invert" aria-hidden="true" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 glass text-oceanic border border-oceanic/10 rounded-xl font-medium text-lg hover:bg-white/50 transition-all duration-200 ease-out flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-nocturnal focus:ring-offset-2">
            View Documentation
          </button>
        </div>
      </div>
    </section>
  );
}
