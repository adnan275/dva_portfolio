import { motion } from 'framer-motion';
import { Search, Database, Settings, PieChart, Presentation } from 'lucide-react';

const processSteps = [
  {
    icon: Search,
    title: "1. Ask (Problem Definition)",
    description: "Before touching data, I define the core business question. What are we trying to solve? Who is the audience? What metrics actually matter?"
  },
  {
    icon: Database,
    title: "2. Prepare (Data Sourcing)",
    description: "Identifying the right data sources. Understanding table structures, relationships, and constraints before extraction."
  },
  {
    icon: Settings,
    title: "3. Process (Data Cleaning & ETL)",
    description: "The most critical step. Writing Python scripts or SQL queries to handle nulls, normalize formats, identify outliers, and engineer new features."
  },
  {
    icon: PieChart,
    title: "4. Analyze (EDA)",
    description: "Using statistical summaries, groupings, and initial plots to find the hidden patterns, correlations, and anomalies in the cleaned dataset."
  },
  {
    icon: Presentation,
    title: "5. Share (Visualization)",
    description: "Building intuitive, interactive Tableau dashboards that guide stakeholders to the 'aha' moment without overwhelming them with unnecessary charts."
  }
];

const Process = () => {
  return (
    <section id="process" className="py-24 bg-black">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How I Think</h2>
          <p className="text-lg text-ink-muted text-balance mx-auto">
            A structured, repeatable approach to turning ambiguous problems into clear, data-backed solutions.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line connecting steps */}
          <div className="hidden md:block absolute left-8 top-8 bottom-8 w-px bg-white/10"></div>

          <div className="space-y-12">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative flex flex-col md:flex-row gap-6 md:gap-10 items-start group"
              >
                <div className="relative z-10 flex shrink-0 items-center justify-center w-16 h-16 rounded-full bg-[#0a0a0a] border-2 border-white/10 shadow-lg shadow-black text-accent-500 group-hover:border-accent-500 group-hover:shadow-accent-500/20 transition-all duration-300">
                  <step.icon size={24} />
                </div>
                
                <div className="md:pt-4">
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-ink-muted leading-relaxed max-w-2xl">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
