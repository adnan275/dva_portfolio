import { motion } from 'framer-motion';

const skillsData = [
  {
    category: "Data Analytics & Engineering",
    skills: [
      { name: "Python", detail: "Pandas, NumPy, Scikit-learn" },
      { name: "SQL", detail: "Complex queries, Aggregations, Window functions" },
      { name: "Data Cleaning", detail: "Handling nulls, Outlier detection, Normalization" },
      { name: "Excel Analytics", detail: "Pivot Tables, Conditional Logic (IF, VLOOKUP), Macros" }
    ]
  },
  {
    category: "Data Visualization & BI",
    skills: [
      { name: "Tableau", detail: "Interactive Dashboards, Calculated Fields, Parameters" },
      { name: "Python Viz", detail: "Matplotlib, Seaborn, Plotly" },
      { name: "Dashboard Design", detail: "KPI framing, User-centric layout, Storytelling" },
      { name: "Reporting", detail: "Business insights extraction, Automated reporting" }
    ]
  },
  {
    category: "Software & AI",
    skills: [
      { name: "Machine Learning", detail: "Predictive modeling, Classification, Regression" },
      { name: "Web Development", detail: "React, Tailwind CSS, REST APIs" },
      { name: "Version Control", detail: "Git, GitHub Workflows" },
      { name: "Database Design", detail: "Schema creation, Relational modeling" }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Stack</h2>
          <p className="text-lg text-ink-muted max-w-2xl text-balance">
            My toolkit is centered around extracting, processing, and visualizing data to drive actionable business outcomes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsData.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 shadow-2xl shadow-black hover:border-white/10 transition-colors duration-300"
            >
              <h3 className="text-xl font-bold text-white mb-6 pb-4 border-b border-white/5">{group.category}</h3>
              <ul className="space-y-6">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="font-semibold text-gray-200 mb-1">{skill.name}</div>
                    <div className="text-sm text-ink-muted leading-snug">{skill.detail}</div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
