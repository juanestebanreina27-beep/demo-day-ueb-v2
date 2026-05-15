import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Sparkles, PartyPopper } from 'lucide-react';
import { useAudioController } from '../hooks/useAudioController';
import { AUDIO_PATHS } from '../data/content';

export default function ScreenWinner() {
  const [revealed, setRevealed] = useState(false);
  const { play } = useAudioController();

  const handleReveal = () => {
    setRevealed(true);
    play(AUDIO_PATHS.winnerReveal, { volume: 1.0 });
  };

  return (
    <section
      className="screen-section flex items-center justify-center relative overflow-hidden"
      id="screen-winner"
      style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF8F0 50%, #FFFFFF 100%)' }}
    >
      {/* Intense glow effects */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(242,93,7,0.12) 0%, rgba(242,140,15,0.06) 40%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(242,93,7,0.08) 0%, transparent 60%)',
          top: '30%',
          right: '10%',
        }}
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(242,117,7,0.06) 0%, transparent 60%)',
          bottom: '20%',
          left: '15%',
        }}
        animate={{ x: [0, -20, 0], y: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Giant watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-giant-fill select-none pointer-events-none">
        GANADOR
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl">
        {/* Trophy icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-primary to-orange-intense flex items-center justify-center shadow-xl shadow-orange-intense/30 glow-orange-intense">
            <Trophy size={36} className="text-white" />
          </div>
        </motion.div>

        {/* Expectation label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-orange text-sm font-bold text-orange-primary uppercase tracking-widest">
            <Sparkles size={14} />
            Y EL EQUIPO GANADOR ES...
          </span>
        </motion.div>

        {/* Reveal area */}
        <div className="mt-10 mb-8 min-h-[120px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.button
                key="reveal-btn"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.5 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(242, 93, 7, 0.35)' }}
                whileTap={{ scale: 0.95 }}
                onClick={handleReveal}
                className="relative group px-12 py-5 rounded-2xl bg-gradient-to-r from-orange-primary via-orange-mid to-orange-intense text-white text-xl font-bold shadow-2xl shadow-orange-primary/30 overflow-hidden"
              >
                <span className="absolute inset-0 bg-white/15 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
                <span className="relative z-10 flex items-center gap-3">
                  <PartyPopper size={24} />
                  Revelar Ganador
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="winner-name"
                initial={{ opacity: 0, scale: 0.5, filter: 'blur(20px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <div
                  className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-orange-primary via-orange-mid to-orange-intense bg-clip-text text-transparent glow-text-orange animate-pulse-glow rounded-2xl p-6"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  [NOMBRE DEL PROYECTO GANADOR]
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="mt-4 text-text-mid text-sm"
                >
                  🎉 ¡Felicitaciones al equipo ganador del Demo Day!
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="w-40 h-0.5 rounded-full bg-gradient-to-r from-transparent via-orange-primary/30 to-transparent mb-8"
        />

        {/* Thank you */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="text-6xl md:text-8xl font-bold text-text-dark tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          MUCHAS{' '}
          <span className="bg-gradient-to-r from-orange-primary to-orange-intense bg-clip-text text-transparent">
            GRACIAS
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5 }}
          className="mt-4 text-text-mid text-sm"
        >
          Demo Day — Proyectos de Emprendimiento UEB · Universidad El Bosque
        </motion.p>
      </div>
    </section>
  );
}
