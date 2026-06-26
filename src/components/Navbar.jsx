import React from 'react';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-mystic/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <img src="/svgs/cube-16-solid.svg" alt="AI Platform Logo" className="w-8 h-8 text-nocturnal" />
            <span className="font-mono font-bold text-xl text-oceanic tracking-tighter">AI.Auto</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#features" className="text-oceanic hover:text-nocturnal px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 ease-out">Features</a>
              <a href="#pricing" className="text-oceanic hover:text-nocturnal px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 ease-out">Pricing</a>
              <button className="bg-oceanic text-arctic hover:bg-nocturnal px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ease-out shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-forsythia focus:ring-offset-2 focus:ring-offset-arctic" aria-label="Get Started">
                Get Started
              </button>
            </div>
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button className="text-oceanic hover:text-nocturnal p-2 focus:outline-none" aria-label="Open Menu">
              <img src="/svgs/x-mark.svg" alt="Menu" className="w-6 h-6 hidden" />
              <div className="w-6 h-0.5 bg-current mb-1.5"></div>
              <div className="w-6 h-0.5 bg-current mb-1.5"></div>
              <div className="w-6 h-0.5 bg-current"></div>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
