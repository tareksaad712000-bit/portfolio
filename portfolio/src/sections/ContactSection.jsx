// src/sections/ContactSection.jsx
export default function ContactSection() {
  return (
    <section id="contact" className="relative bg-slate-950 py-24 px-6 md:px-12 lg:px-20 border-t border-slate-900">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        
        <div className="space-y-3">
          <p className="text-xs font-semibold text-cyan-400 uppercase tracking-widest">Get In Touch</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Let's Build Something Great.</h2>
          <p className="text-slate-400 text-base max-w-xl mx-auto leading-relaxed">
            Whether you want to implement Odoo ERP, extract hidden insights from your business data, or build a scalable web application—I'm open to opportunities.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 max-w-3xl mx-auto">
          <a
            href="tel:+201050789726"
            className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-cyan-500/40 transition-all group"
          >
            <span className="block text-xs font-semibold text-slate-500 uppercase tracking-widest">Call Me</span>
            <span className="block text-white font-bold text-sm mt-1 group-hover:text-cyan-400 transition-colors">01050789726</span>
          </a>

          <a
            href="mailto:rayaantarek24@gmail.com"
            className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-indigo-500/40 transition-all group"
          >
            <span className="block text-xs font-semibold text-slate-500 uppercase tracking-widest">Email</span>
            <span className="block text-white font-bold text-sm mt-1 group-hover:text-indigo-400 transition-colors">rayaantarek24@gmail.com</span>
          </a>

          <a
            href="https://www.linkedin.com/in/tarek-saad-268790283/"
            target="_blank"
            rel="noreferrer"
            className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-emerald-500/40 transition-all group"
          >
            <span className="block text-xs font-semibold text-slate-500 uppercase tracking-widest">LinkedIn</span>
            <span className="block text-white font-bold text-sm mt-1 group-hover:text-emerald-400 transition-colors">View Profile</span>
          </a>
        </div>

        <div className="pt-8">
          <p className="text-xs text-slate-600">Based in Cairo, Giza, Egypt</p>
        </div>

      </div>
    </section>
  );
}