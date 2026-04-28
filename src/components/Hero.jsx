import { motion } from 'framer-motion';
import { ArrowRight, Database, BarChart3 } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-black">
      {/* Background decoration */}
      <div className="absolute top-1/4 -right-64 w-[500px] h-[500px] bg-accent-600/10 rounded-full filter blur-[100px] opacity-70 z-0 pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-64 w-[500px] h-[500px] bg-blue-600/10 rounded-full filter blur-[100px] opacity-70 z-0 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-ink-muted mb-6">
                <span className="w-2 h-2 rounded-full bg-accent-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
                Available for internships
              </span>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                Turning raw data into <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-blue-600">clear decisions.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-ink-muted max-w-2xl mb-10 leading-relaxed text-balance">
                I build end-to-end analytics pipelines and visually intuitive dashboards that solve complex business problems. Specializing in Python, SQL, and Tableau.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#projects" 
                  className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-gray-200 transition-colors"
                >
                  View My Work
                  <ArrowRight size={18} />
                </a>
                <a 
                  href="#contact" 
                  className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-lg bg-transparent border border-white/10 text-white font-medium hover:bg-white/5 transition-colors"
                >
                  Get in touch
                </a>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-4 hidden lg:block">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-900/40 to-transparent rounded-2xl transform rotate-3 scale-105 border border-white/5"></div>
              <div className="relative bg-[#0a0a0a] p-8 rounded-2xl border border-white/10 shadow-2xl shadow-black">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-white/5 rounded-lg text-accent-400 border border-white/5">
                    <Database size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Data Processing</h3>
                    <p className="text-sm text-ink-muted">Python, Pandas, SQL</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/5 rounded-lg text-accent-400 border border-white/5">
                    <BarChart3 size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Visualization</h3>
                    <p className="text-sm text-ink-muted">Tableau, Matplotlib</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
