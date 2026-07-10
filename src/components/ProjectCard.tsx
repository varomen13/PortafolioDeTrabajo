import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';

const PROJECTS_DATA: Project[] = [
  {
    id: 'boutique-janma',
    title: 'Boutique Janma',
    description: 'Sitio web desarrollado para una boutique de ropa con un diseño moderno, intuitivo y ' +
      'completamente responsive. Permite explorar un catálogo organizado mediante filtros por categorías, ' +
      'tallas y colores, además de integrar secciones como ubicación, horarios, contacto y presentación de la tienda.',
    fullDescription: 'Una plataforma de e-commerce de alta gama diseñada con una arquitectura moderna de Next.js. Cuenta con integraciones robustas para la gestión de productos, inventario en tiempo real, autenticación de usuarios avanzada, una pasarela de pago extremadamente segura impulsada por Stripe y un panel administrativo completo de misión crítica con análisis de telemetría de ventas, diagramas financieros dinámicos y métricas de retención de clientes.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJodKT2YXmt93416HAWeXq7OW1PEXScvhroXDrSGU-L8seLhKoqWN0MGWy76C_HE7q-Kjt-l35nAH34IV0jpS6M8IsisC7j4IGQDhkTr0uvP0rJwUpgVxQjDp9peeTnbBrBrfppW0N7JPXD3DOG6PfSOi7pi4jh9jic7s-8GYeiMd6yuLOCRFYVC9QgZLFCXyKMhMhP36YhXd8_o8w2gHSSVnt2Kho4M745Ix3c9rRXMwYr2Z_9jmfSg',
    alt: 'Boutique Janma luxury dashboard',
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind'],
    repoUrl: 'http://2.25.174.243/alvaro_rodriguez/',
    architecture: {
      nodes: [
        { id: 'client', label: 'Client (Next.js)', x: 80, y: 150, type: 'client' },
        { id: 'server', label: 'Server (API Routes)', x: 250, y: 150, type: 'server' },
        { id: 'db', label: 'Database (PostgreSQL)', x: 420, y: 80, type: 'db' },
        { id: 'stripe', label: 'Gateway (Stripe API)', x: 420, y: 220, type: 'integration' },
      ],
      links: [
        { source: 'client', target: 'server' },
        { source: 'server', target: 'db' },
        { source: 'server', target: 'stripe' },
      ],
    },
    logs: [
      'INITIALIZING_BUILD: Boutique Janma v1.8.2...',
      'COMPILED_SUCCESSFULLY: Next.js SSR static & dynamic routes compiled (18.4 MB).',
      'CONNECTING_DATABASE_CLIENT: Connecting to postgresql://janma_prod@host_replica...',
      'DATABASE_STATUS: Connection pool stabilized. 12 schemas verified.',
      'HANDSHAKE_STRIPE_GATEWAY: Secure TLS socket handshakes established [STABLE_OK].',
      'CONTAINER_HEALTH_CHECK: RAM allocation 240MB/512MB, CPU stable.',
      'DISPATCH_SERVED: Container active. Public URL routing live on Cloud Run.'
    ]
  },
  {
    id: 'gasleak',
    title: 'GasLeak',
    description: 'Plataforma web desarrollada para el monitoreo y detección de fugas de gas en tiempo real. ' +
      'Permite visualizar el estado del sistema, supervisar sensores y facilitar la identificación de posibles ' +
      'riesgos mediante una interfaz clara, moderna e intuitiva.',
    fullDescription: 'Un panel de control y sistema de seguridad industrial de nivel empresarial diseñado para monitorear sensores de gas en entornos industriales de alta peligrosidad. Utiliza una arquitectura de baja latencia impulsada por WebSockets (Socket.io) para transmitir métricas en tiempo real a una interfaz de React altamente interactiva con gráficos dinámicos de rendimiento crítico de D3.js. Incluye un sistema de alertas SMS automatizado, registros históricos inmutables e integración de mapas georreferenciados para ubicar fugas instantáneamente.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSpQdjdI87WfCi9lbAjx74TnwSxNfFtGQP-y1_1BzatJsoexFdo2tcYFqlLFIg-EOyUH-5-BnvQIPiJMdY2e7oAG-KWa7eStr7cIyXYefF9KQx8gc8KPIKA6FDGA4ku_1gzzcFFxk5TkCLmOZ92vyZuexYqdKLKaz1vVH4MLEe6q7jzHgbd7FpGzZQroN1NfMN2paXxZXfGJSjsQEtup5XvbGyMYjauFFDHABL36qTLWp2Ul7Bh95OEQ',
    alt: 'GasLeak safety dashboard',
    tags: ['Socket.io', 'Python', 'React', 'D3.js'],
    repoUrl: 'https://github.com/varomen13',
    architecture: {
      nodes: [
        { id: 'client', label: 'Client (React + D3)', x: 80, y: 150, type: 'client' },
        { id: 'server', label: 'Server (Python Socket)', x: 250, y: 150, type: 'server' },
        { id: 'db', label: 'TimescaleDB (PostgreSQL)', x: 420, y: 80, type: 'db' },
        { id: 'alerts', label: 'SMS Core (Twilio Webhook)', x: 420, y: 220, type: 'integration' },
      ],
      links: [
        { source: 'client', target: 'server' },
        { source: 'server', target: 'db' },
        { source: 'server', target: 'alerts' },
      ],
    },
    logs: [
      'SYS_DAEMON_INITIALIZATION: Core event system daemon booted.',
      'WEBSOCKET_ROUTER: Realtime event pipeline listening on secure port 8080.',
      'SENSORS_DISCOVERY: 48 remote telemetry iot nodes registered and authenticated.',
      'METRICS_BUFFER: Allocating high-throughput circular queues for D3 chart rendering.',
      'INTEGRATION_TWILIO_ALERT: Certified SMS protocol connection [HANDSHAKE_CERTIFIED].',
      'THREAD_POOL_STATUS: Allocating 8 worker threads for heavy numerical computing.',
      'CORE_ACTIVE: Mission control ready. Live events polling...'
    ]
  },
  {
    id: 'sahina-app',
    title: 'Sahina App',
    description: 'Aplicación móvil diseñada para ofrecer una experiencia intuitiva y eficiente. Su interfaz ' +
      'moderna y fácil de usar está orientada a brindar una navegación fluida, un alto rendimiento y una ' +
      'interacción sencilla para el usuario.',
    fullDescription: 'Una aplicación de bienestar de vanguardia (PWA) enfocada en mindfulness, meditación, seguimiento de hábitos y aumento de la productividad diaria. Implementa un motor local de sincronización con almacenamiento in-device (IndexedDB) acoplado a Firebase Firestore para replicación de datos fluida en tiempo real entre múltiples dispositivos. Cuenta con algoritmos personalizados para recomendar ejercicios de respiración basados en patrones de uso del usuario y un reproductor de audio binaural de alto rendimiento.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8wA7AxOfwzSwS8y_okwXyIB3276fX2CzckmKncroL3sLOPeestC9lKOCdcehRrc-jusqUcwp7vs4NsClbfeAG69KTnd66ce6EfDoGcfTAAEBrHOzgoaPrlwc69yYdQNnWACGB_vDklLVCm4QKRSZItLabAbEUKP4MRrEyTiJ6qaWy9Hjcj607XJtw01WM_ZhVfdybshio8KzTkM64_a99zJaJwKBPcGHSa-CCh8Y-3ail8FKcqIrg0Q',
    alt: 'Sahina wellness interface',
    tags: ['Firebase', 'PWA', 'Redux', 'IndexedDB'],
    repoUrl: 'https://github.com/varomen13/SaynaApp',
    architecture: {
      nodes: [
        { id: 'client', label: 'Client (PWA React)', x: 80, y: 150, type: 'client' },
        { id: 'local_db', label: 'IndexedDB (Local)', x: 210, y: 50, type: 'db' },
        { id: 'cloud_db', label: 'Firebase Firestore', x: 380, y: 150, type: 'db' },
        { id: 'auth', label: 'Firebase Auth', x: 380, y: 250, type: 'integration' },
      ],
      links: [
        { source: 'client', target: 'local_db' },
        { source: 'client', target: 'cloud_db' },
        { source: 'client', target: 'auth' },
      ],
    },
    logs: [
      'REGISTERING_SERVICE_WORKER: Service worker compiled and cached for offline capability.',
      'FIRESTORE_CONNECTION: Sockets handshaking with Google Firebase gateway [CONNECTED].',
      'LOCAL_INDEXEDDB_INIT: Creating dynamic tables: habits, logs, audio_cache.',
      'WEB_AUDIO_INIT: Compiling low-frequency oscillator nodes for binaural loops.',
      'IDENTITY_HANDSHAKE: OAuth identity handshake validated.',
      'LIGHTHOUSE_AUDIT: PWA performance audit complete: calculated score 100/100.',
      'DESERIALIZE_STATE: Application state hydrate successfully.'
    ]
  }
];

export default function ProjectCard() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [projectTab, setProjectTab] = useState<'info' | 'architecture' | 'console'>('info');
  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState(0);

  // Simulated live-streaming console logs inside the modal
  useEffect(() => {
    if (activeProject && projectTab === 'console') {
      setVisibleLogs([]);
      setLogIndex(0);
    }
  }, [activeProject, projectTab]);

  useEffect(() => {
    if (activeProject && projectTab === 'console' && logIndex < activeProject.logs.length) {
      const timer = setTimeout(() => {
        setVisibleLogs((prev) => [...prev, activeProject.logs[logIndex]]);
        setLogIndex((prev) => prev + 1);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [activeProject, projectTab, logIndex]);

  return (
    <div className="space-y-12">
      {/* Grid displays */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PROJECTS_DATA.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`tech-card group bg-surface-container-low/30 backdrop-blur-md rounded-2xl overflow-hidden glass-panel border border-white/5 transition-all duration-500 cursor-pointer ${
              index === 1 ? 'md:translate-y-12' : ''
            }`}
            onClick={() => {
              setActiveProject(project);
              setProjectTab('info');
            }}
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={project.image}
                alt={project.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            </div>
            
            <div className="p-8">
              <h3 className="font-headline-md text-2xl text-white mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="font-body-md text-on-surface-variant mb-6 line-clamp-3">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white/5 text-xs text-primary-container rounded border border-white/10 font-code-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="inline-flex items-center gap-2 text-primary font-bold group-hover:underline">
                ANALIZAR DEPLOYMENT
                <span className="material-symbols-outlined text-sm">open_in_new</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Expanded Deployment Analysis Dialog */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel w-full max-w-4xl rounded-3xl border-white/10 overflow-hidden relative flex flex-col md:flex-row h-[90vh] md:h-[650px] bg-[#111115]/95 shadow-[0_0_50px_rgba(0,210,255,0.15)]"
            >
              {/* Left Column: Cover & Core Metrics */}
              <div className="w-full md:w-2/5 relative h-48 md:h-full bg-black/40 border-b md:border-b-0 md:border-r border-white/5 overflow-hidden flex flex-col justify-between p-6">
                <div className="absolute inset-0 -z-10 opacity-40">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover filter blur-[2px]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-[#111115]/70 to-black/30" />
                </div>

                <button
                  onClick={() => setActiveProject(null)}
                  className="md:hidden absolute top-4 right-4 bg-black/60 rounded-full p-2 text-white/80 hover:text-white"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>

                <div className="space-y-2 pt-12 md:pt-0">
                  <div className="inline-block px-3 py-1 bg-primary/10 border border-primary/30 text-primary rounded-full text-[9px] font-label-caps">
                    DEPLOYMENT_LOG_ID: {activeProject.id.toUpperCase()}
                  </div>
                  <h2 className="font-display-lg text-3xl md:text-4xl text-white font-extrabold tracking-tight">
                    {activeProject.title}
                  </h2>
                </div>

                <div className="space-y-4 pt-4 md:pt-0">
                  <div className="flex gap-2 flex-wrap">
                    {activeProject.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 bg-white/5 border border-white/5 text-[10px] font-code-sm text-on-surface-variant rounded">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={activeProject.repoUrl}
                      className="flex-1 py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg font-label-caps text-[10px] text-center tracking-wider transition-all hover:scale-[1.02]"
                    >
                      {activeProject.id === 'boutique-janma' ? 'EXPLORAR_PAGINA' : 'EXPLORAR_REPO'}
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Dynamic interactive tab console */}
              <div className="w-full md:w-3/5 flex flex-col h-full overflow-hidden">
                {/* Header Tab controls */}
                <div className="flex border-b border-white/5 bg-black/20 font-label-caps text-[10px] tracking-wider">
                  <button
                    onClick={() => setProjectTab('info')}
                    className={`flex-1 py-4 text-center border-b-2 transition-all ${
                      projectTab === 'info' ? 'border-primary text-primary bg-white/5' : 'border-transparent text-on-surface-variant hover:text-white'
                    }`}
                  >
                    INFO_LOGS
                  </button>
                  <button
                    onClick={() => setProjectTab('architecture')}
                    className={`flex-1 py-4 text-center border-b-2 transition-all ${
                      projectTab === 'architecture' ? 'border-primary text-primary bg-white/5' : 'border-transparent text-on-surface-variant hover:text-white'
                    }`}
                  >
                    SISTEMA_ARQ
                  </button>
                  <button
                    onClick={() => setProjectTab('console')}
                    className={`flex-1 py-4 text-center border-b-2 transition-all ${
                      projectTab === 'console' ? 'border-primary text-primary bg-white/5' : 'border-transparent text-on-surface-variant hover:text-white'
                    }`}
                  >
                    BUILD_CONSOLE
                  </button>
                </div>

                {/* Tab content wrapper */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto bg-black/10">
                  <AnimatePresence mode="wait">
                    {projectTab === 'info' && (
                      <motion.div
                        key="info"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="space-y-6"
                      >
                        <div>
                          <h4 className="text-[10px] font-label-caps text-primary tracking-widest uppercase mb-1">
                            OVERVIEW_DESCRIPTIVO
                          </h4>
                          <p className="text-on-surface-variant font-body-md text-sm leading-relaxed">
                            {activeProject.fullDescription}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                          <div>
                            <h5 className="text-[9px] font-label-caps text-on-surface-variant mb-1">LIVE_ENDPOINT</h5>
                            <span className="font-code-sm text-xs text-white bg-white/5 px-2 py-1 rounded block truncate">
                              https://{activeProject.id}.architect.exe
                            </span>
                          </div>
                          <div>
                            <h5 className="text-[9px] font-label-caps text-on-surface-variant mb-1">PING_METRIC</h5>
                            <span className="font-code-sm text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-1 rounded block">
                              14ms (ONLINE_STABLE)
                            </span>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-white/5 space-y-2">
                          <h4 className="text-[10px] font-label-caps text-primary tracking-widest uppercase">
                            VALORES_CLAVE
                          </h4>
                          <ul className="space-y-2 font-body-md text-sm text-on-surface-variant list-disc pl-4">
                            <li>Optimización SEO y rendimiento crítico (Lighthouse 100/100).</li>
                            <li>Diseño responsive con enfoque modular y alta densidad de datos.</li>
                            <li>Monitoreo continuo con telemetría integrada y alertas.</li>
                          </ul>
                        </div>
                      </motion.div>
                    )}

                    {projectTab === 'architecture' && (
                      <motion.div
                        key="architecture"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="h-full flex flex-col justify-between"
                      >
                        <div className="mb-4">
                          <h4 className="text-[10px] font-label-caps text-primary tracking-widest uppercase mb-1">
                            NETWORK_TOPOLOGY_MAP
                          </h4>
                          <p className="text-on-surface-variant font-body-md text-xs">
                            Esquema estructural interactivo del flujo de datos de {activeProject.title}.
                          </p>
                        </div>

                        {/* Interactive diagram canvas simulated with relative HTML positioning */}
                        <div className="flex-1 relative min-h-[260px] bg-black/40 border border-white/5 rounded-2xl p-4 overflow-hidden">
                          {/* SVG Links */}
                          <svg className="absolute inset-0 w-full h-full pointer-events-none">
                            {activeProject.architecture.links.map((link, idx) => {
                              const fromNode = activeProject.architecture.nodes.find(n => n.id === link.source);
                              const toNode = activeProject.architecture.nodes.find(n => n.id === link.target);
                              if (!fromNode || !toNode) return null;
                              return (
                                <g key={idx}>
                                  <line
                                    x1={`${(fromNode.x / 500) * 100}%`}
                                    y1={`${(fromNode.y / 300) * 100}%`}
                                    x2={`${(toNode.x / 500) * 100}%`}
                                    y2={`${(toNode.y / 300) * 100}%`}
                                    className="stroke-primary/30 stroke-2"
                                    strokeDasharray="4 4"
                                  />
                                </g>
                              );
                            })}
                          </svg>

                          {/* Nodes rendering */}
                          {activeProject.architecture.nodes.map((node) => (
                            <div
                              key={node.id}
                              style={{
                                left: `${(node.x / 500) * 100}%`,
                                top: `${(node.y / 300) * 100}%`,
                                transform: 'translate(-50%, -50%)'
                              }}
                              className={`absolute p-2 px-3 rounded-lg border text-[10px] font-code-sm font-semibold cursor-default select-none shadow-md transition-all duration-300 hover:scale-105 whitespace-nowrap ${
                                node.type === 'client' ? 'bg-primary/20 border-primary text-primary shadow-primary/10' :
                                node.type === 'server' ? 'bg-purple-500/20 border-purple-500 text-purple-400 shadow-purple-500/10' :
                                node.type === 'db' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 shadow-emerald-500/10' :
                                'bg-amber-500/20 border-amber-500 text-amber-400 shadow-amber-500/10'
                              }`}
                            >
                              <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                                {node.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 p-3 bg-white/5 border border-white/5 rounded-xl text-[10px] font-code-sm text-on-surface-variant flex gap-2 items-center">
                          <span className="material-symbols-outlined text-sm text-primary">info</span>
                          Flujo bidireccional mediante socket TLS / API segura.
                        </div>
                      </motion.div>
                    )}

                    {projectTab === 'console' && (
                      <motion.div
                        key="console"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="h-full flex flex-col justify-between"
                      >
                        <div className="mb-4 flex justify-between items-center">
                          <h4 className="text-[10px] font-label-caps text-primary tracking-widest uppercase">
                            COMPILATION_OUTPUT_STREAM
                          </h4>
                          <span className="text-[9px] font-code-sm text-on-surface-variant animate-pulse bg-white/5 px-2 py-0.5 rounded">
                            {logIndex < activeProject.logs.length ? 'STREAMING...' : 'FINISHED'}
                          </span>
                        </div>

                        {/* Retro Terminal Terminal Lines */}
                        <div className="flex-1 bg-black/60 border border-white/5 rounded-2xl p-5 font-mono text-xs text-green-400/90 overflow-y-auto space-y-2 h-[260px] shadow-inner select-text">
                          {visibleLogs.map((log, idx) => (
                            <div key={idx} className="flex gap-2">
                              <span className="text-white/30 font-semibold">{`>`}</span>
                              <span>{log}</span>
                            </div>
                          ))}

                          {logIndex < activeProject.logs.length && (
                            <div className="flex gap-2 items-center text-primary/80">
                              <span className="text-white/30">{`>`}</span>
                              <span className="w-2 h-4 bg-primary animate-pulse" />
                            </div>
                          )}
                        </div>

                        {logIndex === activeProject.logs.length && (
                          <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-[10px] font-code-sm text-emerald-400 flex gap-2 items-center">
                            <span className="material-symbols-outlined text-sm text-emerald-400">verified</span>
                            BUILD COMPLETED IN 4.2 SECONDS. ZERO ERRORS FOUND.
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Close Handshake Modal actions */}
                <div className="p-6 border-t border-white/5 bg-black/20 flex justify-between items-center">
                  <div className="text-[9px] font-code-sm text-on-surface-variant flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    CHANNEL_SECURED
                  </div>
                  <button
                    onClick={() => setActiveProject(null)}
                    className="py-2.5 px-6 border border-white/10 text-white rounded-lg font-label-caps text-[10px] tracking-wider transition-all hover:bg-white/5"
                  >
                    CERRAR_ANALISIS
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
