import { motion } from 'framer-motion';
import { HUB_MEMBERS } from '../data/content';
import { Lightbulb, User } from 'lucide-react';

const cardVariants: any = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ScreenHubTeam() {
  return (
    <section className="screen-section flex items-center justify-center relative" id="screen-hub-team" style={{ background: 'linear-gradient(180deg, #F8F9FA 0%, #FFFFFF 50%, #F8F9FA 100%)' }}>
      {/* Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-giant-watermark select-none pointer-events-none">
        HUB
      </div>

      {/* Glow orbs */}
      <div className="absolute top-10 right-10 w-80 h-80 rounded-full opacity-20 animate-breathe pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(242,140,15,0.15) 0%, transparent 70%)' }} />
      <div className="absolute bottom-10 left-10 w-60 h-60 rounded-full opacity-15 animate-breathe pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(242,93,7,0.12) 0%, transparent 70%)', animationDelay: '2s' }} />

      <div className="relative z-10 flex flex-col items-center px-6 w-full max-w-7xl 2xl:max-w-[1400px]">
        {/* Header badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-orange text-xs font-semibold text-orange-primary uppercase tracking-widest">
            <Lightbulb size={12} />
            Área de Emprendimiento
          </span>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-text-dark mb-3 tracking-tight text-center"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Equipo del HUB
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base md:text-lg xl:text-xl text-text-mid mb-10 text-center max-w-2xl xl:max-w-4xl"
        >
          Conoce a quienes lideran e impulsan el ecosistema de emprendimiento e innovación en la Universidad El Bosque.
        </motion.p>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-10 w-full">
          {HUB_MEMBERS.map((member, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="glass-strong rounded-2xl p-6 md:p-8 xl:p-10 flex flex-col items-center text-center animate-float-slow group"
              style={{ animationDelay: `${index * 0.8}s` }}
            >
              {/* Photo */}
              <div className="w-28 h-28 md:w-36 md:h-36 xl:w-48 xl:h-48 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mb-5 xl:mb-8 overflow-hidden border-2 border-white/60 shadow-md group-hover:shadow-lg group-hover:border-orange-primary/30 transition-all duration-500">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = `<div class="flex flex-col items-center justify-center w-full h-full text-gray-400"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span class="text-[9px] mt-1 opacity-50">${member.image}</span></div>`;
                  }}
                />
              </div>

              {/* Name */}
              <h3 className="text-xl md:text-2xl xl:text-3xl font-bold text-text-dark mb-2 tracking-tight">
                {member.name}
              </h3>

              {/* Role */}
              <p className="text-base md:text-lg xl:text-xl font-medium text-orange-primary mb-3 xl:mb-5 leading-snug">
                {member.role}
              </p>

              {/* Divider */}
              <div className="w-12 h-0.5 rounded-full bg-gradient-to-r from-orange-primary/30 to-transparent mb-3" />

              {/* Description */}
              <p className="text-sm md:text-base xl:text-lg text-text-mid leading-relaxed">
                {member.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
