import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function HandshakeForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState('');
  const [result, setResult] = useState<{ success: boolean; aiReply: string } | null>(null);

  const stages = [
    'ESTABLISHING_SECURE_SOCKET...',
    'ENCRYPTING_PAYLOAD_HASH...',
    'PINGING_CORE_RECEIVER...',
    'TRANSMITTING_SYSTEM_HANDSHAKE...',
    'COMPILING_AI_CONFIRMATION...'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setResult(null);

    // Staggered loading stages simulation for cyberpunk aesthetics
    for (let i = 0; i < stages.length; i++) {
      setLoadingStage(stages[i]);
      await new Promise((resolve) => setTimeout(resolve, 600));
    }

    try {
      const response = await fetch('/api/handshake', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setResult({
          success: true,
          aiReply: data.aiReply,
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setResult({
          success: false,
          aiReply: '[CRITICAL_ERROR] Handshake failed. Fallo de conexión con la pasarela de enlace. Reintentar.',
        });
      }
    } catch (error) {
      console.error(error);
      setResult({
        success: false,
        aiReply: '[CRITICAL_ERROR] Handshake failed. Red inaccesible. Por favor, verifica tu conexión o inténtalo más tarde.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel p-8 md:p-14 rounded-3xl relative overflow-hidden bg-surface-container-low/20 border border-white/5">
      {/* Visual background atmospheric glows */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="text-center mb-10">
        <span className="font-label-caps text-[10px] text-primary tracking-widest block mb-2 uppercase">
          SECURE_HANDSHAKE_PROTOCOL
        </span>
        <h2 className="font-display-lg-mobile text-3xl md:text-4xl text-white font-extrabold mb-3">
          ¿Iniciamos un Handshake?
        </h2>
        <p className="font-body-md text-on-surface-variant max-w-lg mx-auto text-sm">
          Disponible para nuevos despliegues de software, consultoría técnica avanzada y arquitecturas de alto impacto.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center py-16 space-y-6"
          >
            <div className="relative w-16 h-16 flex items-center justify-center">
              <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
              <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin" />
              <span className="material-symbols-outlined text-primary text-xl animate-pulse">
                vpn_lock
              </span>
            </div>
            
            <div className="space-y-2 text-center">
              <h4 className="font-code-sm text-sm text-primary tracking-wide">
                TRANSMITIENDO_PAYLOAD
              </h4>
              <p className="font-mono text-xs text-on-surface-variant font-bold animate-pulse">
                {loadingStage}
              </p>
            </div>
          </motion.div>
        ) : result ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            <div className="bg-black/60 border border-white/10 rounded-2xl p-6 font-mono text-xs text-primary/90 space-y-4 max-w-2xl mx-auto shadow-inner">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <span className="font-bold text-white tracking-widest text-[10px] uppercase">
                  CORE_REPLY_STREAM
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              <div className="space-y-3 whitespace-pre-wrap leading-relaxed">
                {result.aiReply}
              </div>

              <div className="pt-3 border-t border-white/5 flex justify-between items-center text-on-surface-variant text-[9px]">
                <span>IP: ROUTER.SECURE_CLIENT</span>
                <span>STATUS: SECURE_PIPE_OPEN</span>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={() => setResult(null)}
                className="py-2.5 px-6 border border-white/10 text-white rounded-lg font-label-caps text-[10px] tracking-wider hover:bg-white/5 transition-all active:scale-95"
              >
                TRANSMITIR_NUEVO_PAYLOAD
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6 max-w-3xl mx-auto relative z-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2 group">
                <label className="font-label-caps text-[10px] text-on-surface-variant group-focus-within:text-primary transition-colors block">
                  NAME_IDENTIFIER
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="ej. John Doe"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-primary transition-all backdrop-blur-md neon-border-glow font-body-md text-sm"
                />
              </div>

              <div className="space-y-2 group">
                <label className="font-label-caps text-[10px] text-on-surface-variant group-focus-within:text-primary transition-colors block">
                  EMAIL_PROTOCOL
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="ej. john@domain.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-primary transition-all backdrop-blur-md neon-border-glow font-body-md text-sm"
                />
              </div>
            </div>

            <div className="space-y-2 group">
              <label className="font-label-caps text-[10px] text-on-surface-variant group-focus-within:text-primary transition-colors block">
                MESSAGE_PAYLOAD
              </label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Describe tu proyecto o propuesta técnica de handshake..."
                value={formData.message}
                onChange={handleInputChange}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-primary transition-all backdrop-blur-md neon-border-glow font-body-md text-sm"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-primary-container text-on-primary-container font-extrabold py-4 rounded-xl transition-all shadow-lg shadow-primary-container/20 font-label-caps text-xs tracking-wider uppercase"
            >
              TRANSMITIR MENSAJE // HANDSHAKE_INIT
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex gap-4">
          <a
            href="#"
            className="w-10 h-10 glass-panel rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/50 transition-all active:scale-90"
          >
            <span className="material-symbols-outlined text-lg">terminal</span>
          </a>
          <a
            href="#"
            className="w-10 h-10 glass-panel rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/50 transition-all active:scale-90"
          >
            <span className="material-symbols-outlined text-lg">alternate_email</span>
          </a>
          <a
            href="#"
            className="w-10 h-10 glass-panel rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/50 transition-all active:scale-90"
          >
            <span className="material-symbols-outlined text-lg">hub</span>
          </a>
        </div>
        
        <div className="font-code-sm text-xs text-on-surface-variant flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
          ping: developer@portfolio.exe
        </div>
      </div>
    </div>
  );
}
