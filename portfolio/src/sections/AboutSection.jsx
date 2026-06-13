// src/sections/AboutSection.jsx

export default function AboutSection() {
  const experiences = [
    {
      date: "Jul 2025 - Jan 2026",
      role: "Operation System Specialist",
      company: "CITIC, Abbassia",
      desc: "Managed system operations and ensured workflow efficiency. Monitored system performance and reported technical issues to improve productivity.",
    },

    {
      date: "Jul 2023 - Jun 2025",
      role: "Technical Support Specialist",
      company: "WE, Smart Village",
      desc: "Provided high-level technical support for one of Egypt's largest telecom providers. Resolved customer inquiries professionally while maintaining high satisfaction rates.",
    },

    {
      date: "Feb 2023 - Jun 2023",
      role: "Medical Sales Representative",
      company: "Al Memmal Lab, Ali-Shams Eldeen, Mohandseen",
      desc: "Developed marketing strategies and conducted market research to expand client base and improve product reach.",
    },

    {
      date: "Jan 2019 - Feb 2023",
      role: "Assistant Branch Manager",
      company: "Lovely Land | Curva, Mall Of Arabia, Mohandseen",
      desc: "Led sales teams to achieve monthly targets and managed daily branch operations. Handled inventory, cash flow, and staff scheduling. Analyzed sales reports to identify growth opportunities.",
    },
  ];

  return (
    <section
      id="about"
      className="relative bg-slate-950 py-24 px-6 md:px-12 lg:px-20 border-t border-slate-900"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* LEFT SIDE */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">
            Professional Profile
          </p>

          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Bridging Business Logic &{" "}
            <span className="text-slate-500">Technical Execution</span>
          </h2>

          <p className="text-slate-400 text-sm leading-relaxed">
            MIS graduate with strong experience in operations, technical support,
            sales, and business analysis. Currently focusing on ERP systems and Odoo development.
          </p>

          <p className="text-slate-400 text-sm leading-relaxed">
            Skilled in turning business processes into structured systems using
            Python, SQL, Power BI, and automation tools.
          </p>

          {/* LINKS (FIXED) */}
          <div className="flex flex-wrap gap-3 mt-4">
            
            <a
              href="/#about"
              className="px-4 py-2 text-xs rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 hover:bg-cyan-500/20 transition">
                🌐 Live Portfolio
                </a>

            <a
              href="https://www.linkedin.com/in/tarek-saad-268790283"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 text-xs rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:border-cyan-500/40 hover:text-cyan-300 transition"
            >
              💼 LinkedIn Profile
            </a>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-7 space-y-8">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest pl-4">
            Career Summary
          </p>

          <div className="relative border-l border-slate-800 ml-4 space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-6 group">

                <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-slate-800 border border-slate-700 group-hover:bg-cyan-400 group-hover:border-cyan-400 transition-colors" />

                <span className="text-xs text-slate-500 font-medium">
                  {exp.date}
                </span>

                <h3 className="text-white font-bold text-lg mt-1 group-hover:text-cyan-400 transition-colors">
                  {exp.role}
                </h3>

                <h4 className="text-sm text-slate-400 font-medium">
                  {exp.company}
                </h4>

                <p className="text-slate-500 text-xs mt-2 leading-relaxed max-w-xl">
                  {exp.desc}
                </p>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}