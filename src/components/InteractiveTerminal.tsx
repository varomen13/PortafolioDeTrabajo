import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Message } from '../types';

export default function InteractiveTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([
    'ARCHITECT.EXE OS [Version 2.4.0]',
    '(c) 2026 ARCHITECT CORE. Todos los derechos reservados.',
    '',
    'Escribe "help" para ver la lista de comandos disponibles, o simplemente',
    'comienza a chatear directamente con mi asistente de IA.',
    ''
  ]);
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const consoleEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Auto scroll to bottom of console
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  // Focus input on console open or click
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  const addLines = (lines: string[]) => {
    setHistory((prev) => [...prev, ...lines]);
  };

  const handleCommand = async (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    addLines([`guest@architect.exe:~$ ${trimmed}`]);
    const args = trimmed.split(' ');
    const baseCmd = args[0].toLowerCase();

    switch (baseCmd) {
      case 'help':
        addLines([
          'Comandos de consola del sistema disponibles:',
          '  help        - Desplegar este menú de ayuda.',
          '  about       - Conocer la biografía del Arquitecto.',
          '  projects    - Listar los despliegues de proyectos destacados.',
          '  skills      - Listar el ecosistema de tecnologías y stacks.',
          '  status      - Mostrar la telemetría actual de este nodo.',
          '  contact     - Obtener las coordenadas del Handshake.',
          '  clear       - Limpiar el búfer de la terminal.',
          '  chat <msg>  - Hablar directamente con el núcleo de Inteligencia Artificial.',
          '',
          'Nota: También puedes escribir preguntas en lenguaje natural para chatear directamente.'
        ]);
        break;

      case 'about':
        addLines([
          'SOBRE EL ARQUITECTO:',
          '  Desarrollador Full Stack experto en la ingeniería de arquitecturas',
          '  digitales de alto rendimiento, optimización y diseño visual de vanguardia.',
          '  Especializado en acoplamientos complejos (React, Next.js, Node.js, Express, DBs).',
          '  Uptime histórico de producción: 99.9%. Código limpio e inmutable.'
        ]);
        break;

      case 'projects':
        addLines([
          'PROYECTOS ACTIVOS DEPLOYED:',
          '  1. Boutique Janma - E-commerce de lujo con Next.js, Stripe y Postgres.',
          '  2. GasLeak        - Monitoreo industrial con Socket.io (WebSockets) y React.',
          '  3. Sahina App     - PWA de bienestar personal con Firebase y Redux.',
          '  Escribe el nombre de un proyecto en el formulario superior para analizarlo.'
        ]);
        break;

      case 'skills':
      case 'tech':
        addLines([
          'ECOSISTEMA TECNOLÓGICO:',
          '  - Frontend:  React 19, TypeScript, Next.js, Tailwind CSS, Motion.',
          '  - Backend:   Node.js, Express, WebSockets (Socket.io), REST APIs.',
          '  - Databases: PostgreSQL, TimescaleDB, MongoDB, Firebase Firestore.',
          '  - DevOps:    Docker, Linux, Cloud Run, CI/CD pipelines, Git.'
        ]);
        break;

      case 'status':
        const load = (Math.random() * 0.4 + 0.1).toFixed(2);
        const uptime = Math.floor(performance.now() / 1000);
        addLines([
          'TELEMETRÍA ACTUAL DEL SISTEMA:',
          `  - Core Status:      [ONLINE_STABLE]`,
          `  - CPU Load Average: ${load}%`,
          `  - Active Node:      US-EAST1-B (Cloud Run Container)`,
          `  - System Uptime:    ${uptime}s`,
          `  - Port Bind:        3000 (HTTP proxy redirect active)`
        ]);
        break;

      case 'contact':
        addLines([
          'PROTOCOLO HANDSHAKE ACTIVO:',
          '  - E-mail:           Mryuyis14@gmail.com',
          '  - Portfolio URI:    https://architect.exe',
          '  Completa el formulario inferior de handshake para una confirmación',
          '  inmediata asistida por Inteligencia Artificial.'
        ]);
        break;

      case 'clear':
        setHistory([]);
        break;

      default:
        // By default, trigger AI chat in case of other natural language queries
        setLoading(true);
        addLines(['[SYS] Conectando con el núcleo de IA...']);

        // Format message history
        const userMsg = trimmed.startsWith('chat ') ? trimmed.slice(5) : trimmed;
        const currentMessageList: Message[] = [
          ...chatHistory,
          { role: 'user', content: userMsg, timestamp: new Date().toISOString() }
        ];

        try {
          const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: currentMessageList })
          });

          const data = await response.json();
          if (response.ok && data.text) {
            addLines([`[IA_CORE_REPLY]:`, data.text, '']);
            setChatHistory([
              ...currentMessageList,
              { role: 'assistant', content: data.text, timestamp: new Date().toISOString() }
            ]);
          } else {
            addLines([`[ERROR_LOG]: No se pudo recibir respuesta del núcleo de IA.`]);
          }
        } catch (error) {
          addLines([`[CRITICAL_NET_FAIL]: No hay conexión con la pasarela del backend.`]);
        } finally {
          setLoading(false);
        }
        break;
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal;
    if (!cmd.trim()) return;
    setInputVal('');
    handleCommand(cmd);
  };

  return (
    <>
      {/* Floating terminal trigger button at bottom-right */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-3 px-5 py-3.5 bg-black/80 hover:bg-[#111115] border border-primary/30 hover:border-primary text-primary font-bold rounded-full shadow-lg shadow-primary/10 transition-all font-label-caps text-[10px]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          {isOpen ? 'CERRAR_CONSOLA' : 'CONSOLA_AI // READY'}
        </motion.button>
      </div>

      {/* Retro Floating Console Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="fixed bottom-24 right-6 w-[92vw] sm:w-[480px] h-[400px] glass-panel border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,210,255,0.2)] z-40 flex flex-col bg-[#0b0b0e]/95"
            onClick={() => inputRef.current?.focus()}
          >
            {/* Terminal Top Nav Header */}
            <div className="flex justify-between items-center bg-black/40 px-5 py-3 border-b border-white/5 select-none font-label-caps text-[9px] tracking-wider text-on-surface-variant">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-sm animate-pulse">terminal</span>
                <span>TERMINAL_AI // COOP_SHELL</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(false);
                }}
                className="text-on-surface-variant hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>

            {/* Terminal Logs View screen */}
            <div className="flex-1 p-5 overflow-y-auto font-mono text-xs text-green-400 space-y-2.5 scrollbar-thin select-text bg-[#0b0b0e]/60">
              {history.map((line, idx) => (
                <div key={idx} className="whitespace-pre-wrap leading-relaxed">
                  {line}
                </div>
              ))}
              {loading && (
                <div className="flex gap-2 items-center text-primary/80">
                  <span>SYSTEM_PROBING_AI...</span>
                  <span className="w-1.5 h-3 bg-primary animate-pulse" />
                </div>
              )}
              <div ref={consoleEndRef} />
            </div>

            {/* Terminal Command Input Field */}
            <form
              onSubmit={handleFormSubmit}
              className="border-t border-white/5 bg-black/40 px-5 py-3 flex items-center gap-2 font-mono text-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-primary font-bold">guest@architect.exe:~$</span>
              <input
                ref={inputRef}
                type="text"
                autoFocus
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder='Escribe "help" o chatea...'
                className="flex-1 bg-transparent border-none text-white focus:outline-none placeholder-white/15"
                disabled={loading}
              />
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
