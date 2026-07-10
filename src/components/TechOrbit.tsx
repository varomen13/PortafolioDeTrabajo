import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TechItem } from '../types';

const TECH_DATA: TechItem[] = [
  { name: 'React', category: 'frontend', level: 5, experience: '4+ Años' },
  { name: 'TypeScript', category: 'frontend', level: 5, experience: '3+ Años' },
  { name: 'Node.js', category: 'backend', level: 5, experience: '3+ Años' },
  { name: 'Express', category: 'backend', level: 5, experience: '3+ Años' },
  { name: 'MongoDB', category: 'database', level: 4, experience: '2 Años' },
  { name: 'Git & GitHub', category: 'devops', level: 5, experience: '4 Años' },
];

export default function TechOrbit() {
  const [viewMode, setViewMode] = useState<'orbit' | 'grid'>('grid');
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredTech = TECH_DATA.filter(
    (tech) => filterCategory === 'all' || tech.category === filterCategory
  );

  return (
    <div className="space-y-12">
      {/* Control Panel */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-6 glass-panel p-4 rounded-2xl border-white/5 max-w-2xl mx-auto">
        <div className="flex gap-2 p-1 bg-black/40 rounded-lg border border-white/5">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-4 py-2 rounded-md font-label-caps text-xs transition-all flex items-center gap-2 ${
              viewMode === 'grid'
                ? 'bg-primary-container text-on-primary-container shadow-lg shadow-primary-container/20'
                : 'text-on-surface-variant hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-sm">grid_view</span>
            BENTO GRID
          </button>
          <button
            onClick={() => setViewMode('orbit')}
            className={`px-4 py-2 rounded-md font-label-caps text-xs transition-all flex items-center gap-2 ${
              viewMode === 'orbit'
                ? 'bg-primary-container text-on-primary-container shadow-lg shadow-primary-container/20'
                : 'text-on-surface-variant hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-sm">orbit</span>
            ORBIT SYSTEM
          </button>
        </div>

        {viewMode === 'grid' && (
          <div className="flex gap-2 overflow-x-auto max-w-full pb-1 sm:pb-0">
            {['all', 'frontend', 'backend', 'database', 'devops'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-[10px] font-label-caps border transition-all uppercase ${
                  filterCategory === cat
                    ? 'border-primary text-primary bg-primary/10'
                    : 'border-white/10 text-on-surface-variant hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Orbit / Grid View Area */}
      <div className="min-h-[460px] flex items-center justify-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          {viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-3xl px-4"
            >
              {filteredTech.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedTech(tech)}
                  className="glass-panel p-5 rounded-2xl border border-white/5 hover:border-primary/40 hover:bg-primary-container/5 transition-all duration-300 cursor-pointer group flex flex-col justify-between h-40 relative overflow-hidden"
                  whileHover={{ y: -6, scale: 1.02 }}
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-bl-full -z-10 group-hover:bg-primary/10 transition-colors" />
                  
                  <div>
                    <span className="text-[9px] font-label-caps text-on-surface-variant uppercase tracking-wider block mb-1">
                      {tech.category}
                    </span>
                    <h3 className="font-headline-md text-lg text-white font-bold group-hover:text-primary transition-colors">
                      {tech.name}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    {/* Stars level indicator */}
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            i < tech.level ? 'bg-primary shadow-[0_0_5px_rgba(0,210,255,0.8)]' : 'bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-code-sm text-on-surface-variant block">
                      {tech.experience}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="orbit"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6 }}
              className="relative w-[500px] h-[500px] flex items-center justify-center scale-90 md:scale-100"
            >
              {/* Static orbital lines */}
              <div className="absolute w-[180px] h-[180px] border border-white/5 rounded-full pointer-events-none" />
              <div className="absolute w-[280px] h-[280px] border border-white/5 rounded-full pointer-events-none" />
              <div className="absolute w-[380px] h-[380px] border border-white/5 rounded-full pointer-events-none" />
              <div className="absolute w-[460px] h-[460px] border border-white/5 rounded-full pointer-events-none" />

              {/* Core Nucleus */}
              <div className="z-10 w-28 h-28 glass-panel rounded-full flex flex-col items-center justify-center border-primary/40 shadow-[0_0_40px_rgba(0,210,255,0.25)] text-center">
                <span className="material-symbols-outlined text-primary text-2xl animate-pulse">
                  terminal
                </span>
                <span className="font-label-caps text-[9px] text-primary tracking-widest mt-1">
                  CORE_STACK
                </span>
              </div>

              {/* Orbiting technologies */}
              {TECH_DATA.map((tech, i) => {
                // Assign each tech to an orbit radius and orbital speed
                const radius = 90 + (i % 4) * 45; // 90, 135, 180, 225 px
                const duration = 12 + i * 4; // varying speed
                const delay = -(i * 3.5); // stagger initial starts

                return (
                  <div
                    key={tech.name}
                    className="absolute inset-0 flex items-center justify-center animate-spin pointer-events-none"
                    style={{
                      animationDuration: `${duration}s`,
                      animationDelay: `${delay}s`,
                      animationTimingFunction: 'linear',
                      animationIterationCount: 'infinite',
                    }}
                  >
                    <div
                      className="absolute glass-panel px-3.5 py-1.5 rounded-full border-white/10 hover:border-primary/60 hover:text-primary transition-all duration-300 pointer-events-auto cursor-pointer flex items-center gap-1.5 active:scale-95 text-xs text-on-surface-variant font-code-sm hover:scale-110 whitespace-nowrap"
                      style={{
                        transform: `translateX(${radius}px) rotate(0deg)`,
                        // We counter-rotate the item content so text remains right side up
                        animationName: 'counter-rotate',
                        animationDuration: `${duration}s`,
                        animationDelay: `${delay}s`,
                        animationTimingFunction: 'linear',
                        animationIterationCount: 'infinite',
                        animationDirection: 'reverse',
                      }}
                      onClick={() => setSelectedTech(tech)}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        tech.category === 'frontend' ? 'bg-primary' :
                        tech.category === 'backend' ? 'bg-purple-400' :
                        tech.category === 'database' ? 'bg-emerald-400' : 'bg-amber-400'
                      }`} />
                      {tech.name}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tech Inspection Modal */}
      <AnimatePresence>
        {selectedTech && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTech(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel p-8 rounded-3xl border-white/10 max-w-md w-full relative overflow-hidden"
            >
              {/* Corner tech line decoration */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/10 to-transparent pointer-events-none" />

              <button
                onClick={() => setSelectedTech(null)}
                className="absolute top-4 right-4 text-on-surface-variant hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>

              <span className="text-[10px] font-label-caps text-primary tracking-widest uppercase block mb-1">
                SYSTEM_NODE_DETAILS // {selectedTech.category}
              </span>
              <h2 className="font-display-lg-mobile text-3xl text-white font-extrabold mb-4">
                {selectedTech.name}
              </h2>

              <div className="space-y-6 pt-4 border-t border-white/5">
                <div>
                  <h4 className="font-label-caps text-[10px] text-on-surface-variant tracking-wider uppercase mb-1">
                    EXPERIENCE_LOG
                  </h4>
                  <p className="text-white font-body-md text-base">{selectedTech.experience} de desarrollo activo</p>
                </div>

                <div>
                  <h4 className="font-label-caps text-[10px] text-on-surface-variant tracking-wider uppercase mb-1">
                    PROFICIENCY_INDEX
                  </h4>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-4 h-4 rounded-full flex items-center justify-center border border-white/10 ${
                            i < selectedTech.level ? 'bg-primary border-primary/20 shadow-[0_0_8px_rgba(0,210,255,0.6)]' : 'bg-transparent'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-code-sm text-sm text-primary font-bold">
                      {(selectedTech.level * 20)}% PERFORMANCE
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-label-caps text-[10px] text-on-surface-variant tracking-wider uppercase mb-1">
                    INTEGRATION_CAPABILITY
                  </h4>
                  <p className="text-on-surface-variant font-body-md text-sm leading-relaxed">
                    Despliegue e integración fluida en arquitecturas de alto rendimiento. Capacidad nativa de acoplamiento con sistemas de backend, APIs RESTful/GraphQL, bases de datos y sistemas en contenedores.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedTech(null)}
                className="mt-8 w-full py-3.5 bg-primary-container text-on-primary-container font-bold rounded-xl transition-all hover:scale-[1.02] active:scale-95 font-label-caps text-xs shadow-lg shadow-primary-container/20"
              >
                CIERRE PROTOCOLO_DETALLE
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Embedded counter-rotate CSS */}
      <style>{`
        @keyframes counter-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
