import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const Home = () => {
  return (
    <div className="hero-trigger min-h-[300vh]">
      {/* Section 1: Hero */}
      <section className="h-screen flex flex-col items-center justify-center text-center p-10">
        <motion.h1 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-[15vw] font-black leading-none tracking-tighter select-none"
        >
          AERO<br />COLA
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-xl max-w-lg mt-8 opacity-60 font-medium"
        >
          Engineered for the elite. A fusion of neural-tech extraction and cinematic flavor profiles.
        </motion.p>
        <div className="flex gap-4 mt-10">
          <button className="bg-black text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform">
            Pre-Order Now <ArrowRight size={20} />
          </button>
          <button className="glass px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform">
            Watch Story <Play size={20} />
          </button>
        </div>
      </section>

      {/* Section 2: Cherry Morph Trigger */}
      <section className="h-screen flex items-center justify-start px-20 relative">
        <div className="max-w-xl">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-secondary font-black tracking-widest text-sm uppercase mb-4 block"
          >
            New Release
          </motion.span>
          <h2 className="text-7xl font-black mb-6">CHERRY<br />VELOCITY</h2>
          <p className="text-lg opacity-70 leading-relaxed">
            A high-octane blend of black cherry essence and pressurized carbonation. 
            Designed to keep you in the flow state longer.
          </p>
        </div>
      </section>

      {/* Section 3: Ingredients Particle System Trigger */}
      <section className="h-screen flex items-center justify-end px-20 text-right">
        <div className="max-w-xl">
          <h2 className="text-7xl font-black mb-6">RAW<br />ELEMENTS</h2>
          <p className="text-lg opacity-70 leading-relaxed">
            Pure cola nuts, Madagascar vanilla, and mountain-filtered water. 
            No synthetics, just pure kinetic energy.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
