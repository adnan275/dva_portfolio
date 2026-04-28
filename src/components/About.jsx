import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-black border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Analytical Mindset. <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-blue-600">Problem Solver.</span></h2>
            <div className="space-y-4 text-ink-muted text-lg leading-relaxed">
              <p>
                I am a Computer Science student specializing in Artificial Intelligence, with a deep focus on Data Analytics and Visualization. I don't just write queries or build charts—I extract business value from raw data.
              </p>
              <p>
                My approach to analytics is structured and logical. I follow the complete data lifecycle: <strong className="text-white font-medium">Ask → Prepare → Process → Analyze → Share</strong>. This ensures that every dashboard I build directly answers critical business questions and drives action.
              </p>
              <p>
                Whether it's cleaning messy datasets with Python, extracting insights with SQL, or designing intuitive Tableau dashboards, I prioritize clarity and impact over decorative complexity.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#0a0a0a] p-8 rounded-2xl border border-white/5 shadow-2xl shadow-black"
          >
            <h3 className="text-xl font-bold mb-6 text-white">Core Competencies</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-sm uppercase tracking-wider text-ink-muted font-semibold mb-2">Data Processing & Engineering</h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Building robust ETL pipelines, handling missing data, identifying outliers, and transforming raw inputs into analysis-ready formats using Python and SQL.
                </p>
              </div>
              
              <div className="w-full h-px bg-white/10"></div>
              
              <div>
                <h4 className="text-sm uppercase tracking-wider text-ink-muted font-semibold mb-2">Exploratory Data Analysis (EDA)</h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Uncovering hidden patterns, correlation analysis, and statistical grouping to find the "why" behind the numbers before visualization begins.
                </p>
              </div>
              
              <div className="w-full h-px bg-white/10"></div>
              
              <div>
                <h4 className="text-sm uppercase tracking-wider text-ink-muted font-semibold mb-2">Visual Storytelling</h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Designing purposeful dashboards that highlight KPIs, enable deep-dives through filtering, and guide stakeholders to data-driven conclusions without clutter.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
