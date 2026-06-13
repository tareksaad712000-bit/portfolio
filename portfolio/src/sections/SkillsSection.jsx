// src/sections/SkillsSection.jsx
export default function SkillsSection() {
  const skillGroups = [
    {
      category: "Odoo ERP & Business Flow",
      skills: ["Business Process Analysis", "Inventory Flow", "Sales Flow", "POS Operations", "Functional Consulting"]
    },
    {
      category: "Data Analysis & BI",
      skills: ["SQL", "Power BI", "Advanced Excel", "Data Modeling", "Business Reporting"]
    },
    {
      category: "Development & Databases",
      skills: ["Python", "JavaScript", "React.js", "PHP", "Laravel", "PostgreSQL", "HTML5 & CSS3"]
    },
    {
      category: "Systems & Operations",
      skills: ["Mainframe Operations", "Technical Support", "Linux Ubuntu Server", "System Monitoring"]
    }
  ];

  return (
    <section id="skills" className="relative bg-slate-950 py-24 px-6 md:px-12 lg:px-20 border-t border-slate-900">
      <div className="max-w-6xl mx-auto">
        
        <div className="mb-12">
          <p className="text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-2">Capabilities</p>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">Core Competencies & Toolstack</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group, idx) => (
            <div key={idx} className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 space-y-4">
              <h3 className="text-white font-bold text-sm tracking-wide uppercase text-slate-500 border-b border-slate-800 pb-2">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-900 text-slate-300 border border-slate-800 hover:border-cyan-500/30 hover:text-cyan-400 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}