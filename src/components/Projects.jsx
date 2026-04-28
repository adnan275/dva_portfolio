import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { GithubIcon as Github } from './Icons';

const projectsData = [
  {
    id: "loan-risk",
    title: "Loan Default Risk Analytics Dashboard",
    theme: "red", // Conceptual theme, mapped to neutral UI with red accents
    repo: "https://github.com/adnan275/SectionE_Group15",
    problem: "Financial institutions need to accurately identify which borrowers are most likely to default based on financial and demographic data, but raw data alone is difficult to interpret at scale.",
    approach: [
      "Extracted and randomized a dataset of 148k+ rows down to a representative 25k sample to handle processing limits.",
      "Cleaned missing values using median imputation for numerical financial metrics.",
      "Engineered a new categorical feature ('credit_score_band') to simplify continuous credit scores into actionable ranges.",
      "Designed a structured dashboard focusing on the strongest predictors of default: Loan-to-Value (LTV) and Debt-to-Income (DTI)."
    ],
    tools: ["Python", "Pandas", "Google Sheets (Pivot Tables)", "Data Engineering"],
    insights: [
      "Loan-to-Value (LTV) ratio proved to be the strongest predictor of default across all segments.",
      "Borrowers with a Debt-to-Income (DTI) ratio > 50 exhibit critically high risk, regardless of other factors.",
      "The North-East region showed the highest overall default risk, suggesting geographic economic factors at play."
    ],
    businessImpact: "Allows risk assessment teams to shift focus from single-variable indicators (like just credit score) to compound financial capacity metrics, improving underwriting accuracy.",
    imageColor: "from-rose-100 to-rose-50",
    image: "/project1.png"
  },
  {
    id: "amazon-electronics",
    title: "Amazon Electronics Market Intelligence",
    theme: "blue",
    repo: "https://github.com/adnan275/E_G1_DVACapstone2",
    problem: "Sellers and analysts lack a consolidated view of product performance, pricing strategies, and customer sentiment within the competitive Amazon Electronics category.",
    approach: [
      "Constructed an ETL pipeline to clean and structure raw product data.",
      "Conducted Exploratory Data Analysis (EDA) using Python to identify pricing distributions and rating correlations.",
      "Developed a comprehensive Tableau dashboard focusing on key metrics like Avg Rating, Discount %, and Best Seller Rate.",
      "Segmented analysis by product category to uncover niche market opportunities."
    ],
    tools: ["Python", "SQL", "Tableau", "ETL Pipelines"],
    insights: [
      "High discount percentages do not strongly correlate with higher ratings, indicating price is not the sole driver of satisfaction.",
      "Certain sub-categories (like wearables) exhibit higher volatility in pricing and coupon adoption.",
      "Products with active coupon strategies show a measurable difference in sales velocity compared to static discounts."
    ],
    businessImpact: "Provides e-commerce strategists with data-backed insights on how to price items, manage discounts, and identify which product categories offer the best return on investment.",
    imageColor: "from-blue-100 to-blue-50",
    image: "/project2.png"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-black border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Selected Work</h2>
          <p className="text-lg text-ink-muted max-w-2xl text-balance">
            End-to-end analytics projects demonstrating the journey from messy raw data to strategic business insights.
          </p>
        </motion.div>

        <div className="space-y-24 md:space-y-32">
          {projectsData.map((project, idx) => (
            <div key={project.id} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Project Details */}
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tools.map(tool => (
                      <span key={tool} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-xs font-medium text-ink-muted">
                        {tool}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">{project.title}</h3>
                  
                  <div className="space-y-8">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-2 flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${project.theme === 'red' ? 'bg-rose-500' : 'bg-blue-500'} shadow-[0_0_8px_currentColor]`}></span>
                        The Problem
                      </h4>
                      <p className="text-ink-muted leading-relaxed">{project.problem}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-3">Approach & Logic</h4>
                      <ol className="space-y-3 text-ink-muted list-decimal list-inside marker:text-ink-faint">
                        {project.approach.map((step, i) => (
                          <li key={i} className="leading-relaxed pl-1 text-sm md:text-base">{step}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="bg-[#0a0a0a] p-6 rounded-xl border border-white/5 shadow-2xl shadow-black">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-3">Key Insights</h4>
                      <ul className="space-y-3 text-ink-muted">
                        {project.insights.map((insight, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <ArrowRight className={`shrink-0 mt-1 ${project.theme === 'red' ? 'text-rose-500' : 'text-blue-500'}`} size={16} />
                            <span className="leading-relaxed text-sm">{insight}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <div className="mt-6 pt-6 border-t border-white/10">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-2">Business Impact</h4>
                        <p className="text-gray-300 text-sm leading-relaxed font-medium">{project.businessImpact}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 pt-4">
                      <a 
                        href={project.repo} 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-accent-500 transition-colors"
                      >
                        <Github size={18} />
                        View Repository
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Conceptual Image / Visual Representation */}
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="sticky top-32"
                >
                  <div className={`aspect-[4/3] rounded-2xl bg-[#050505] border border-white/10 shadow-2xl shadow-black overflow-hidden flex items-center justify-center relative hover:border-accent-500 transition-colors duration-300 group`}>
                    <a href={project.repo} target="_blank" rel="noreferrer" className="w-full h-full block">
                      <img 
                        src={project.image} 
                        alt={`${project.title} screenshot`}
                        className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                    </a>
                    <div className="absolute inset-0 ring-1 ring-inset ring-ink/5 rounded-2xl pointer-events-none"></div>
                  </div>
                </motion.div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
