import React, { useState, useEffect } from 'react';

const featuresData = [
  { id: 0, title: 'Real-time Analytics', desc: 'Monitor your data streams with millisecond precision and rich visual dashboards.', icon: 'chart-pie.svg' },
  { id: 1, title: 'Global Sync', desc: 'Distributed state management across all regions.', icon: 'arrow-path.svg' },
  { id: 2, title: 'Advanced Settings', desc: 'Granular control over your AI automation pipelines and webhook endpoints.', icon: 'cog-8-tooth.svg' },
  { id: 3, title: 'Deep Search', desc: 'Find any data point with vector-based semantic search.', icon: 'search.svg' },
];

export default function Features() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section id="features" className="py-24 bg-mystic/10 px-4" aria-label="Core Features">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-mono font-bold text-center mb-16 text-oceanic">
          Core Features
        </h2>

        {/* Bento Grid on Desktop, Accordion on Mobile */}
        <div className="flex flex-col md:grid md:grid-cols-3 md:grid-rows-2 gap-4">
          {featuresData.map((feat, index) => {
            const isActive = activeIndex === index;
            const spanClass = index === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-1 md:row-span-1";
            
            return (
              <article 
                key={feat.id}
                onMouseEnter={() => {
                  if (!isMobile) setActiveIndex(index);
                }}
                onClick={() => {
                  if (isMobile) setActiveIndex(index);
                }}
                className={`
                  relative overflow-hidden rounded-2xl glass transition-all duration-300 ease-in-out cursor-pointer
                  border border-oceanic/5
                  ${spanClass}
                  ${isActive ? 'ring-2 ring-saffron bg-white/40 shadow-lg md:scale-[1.02] md:bg-white/60 z-10' : 'hover:bg-white/20 hover:shadow-md'}
                `}
                aria-expanded={isActive}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
              >
                <header className="p-6 flex items-center justify-between pointer-events-none">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl transition-colors duration-200 ${isActive ? 'bg-saffron/20' : 'bg-mystic'}`}>
                      <img src={`/svgs/${feat.icon}`} alt="" aria-hidden="true" className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-mono text-oceanic">{feat.title}</h3>
                  </div>
                  <img 
                    src="/svgs/chevron-down.svg" 
                    alt="" 
                    aria-hidden="true"
                    className={`w-5 h-5 md:hidden transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`} 
                  />
                </header>

                <div 
                  className={`
                    px-6 overflow-hidden transition-all duration-400 ease-in-out
                    md:max-h-[500px] md:opacity-100 md:pb-6 md:h-full
                    ${isActive ? 'max-h-[300px] opacity-100 pb-6' : 'max-h-0 opacity-0 md:opacity-100 md:pb-6'}
                  `}
                >
                  <p className="text-nocturnal/80 font-sans leading-relaxed">
                    {feat.desc}
                  </p>
                  
                  {index === 0 && (
                     <div className={`mt-8 hidden md:flex w-full h-40 bg-gradient-to-r from-oceanic to-nocturnal rounded-xl opacity-90 relative overflow-hidden items-center justify-center transition-transform duration-400 ${isActive ? 'scale-105' : ''}`}>
                       <img src="/svgs/chart-pie.svg" alt="" aria-hidden="true" className="w-20 h-20 opacity-20 filter invert" />
                     </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
