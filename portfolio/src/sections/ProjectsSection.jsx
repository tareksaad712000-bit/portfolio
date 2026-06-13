// src/sections/ProjectsSection.jsx
import { useState } from "react";
import { projectsData, projectCategories } from "../data/projectsData";

// ── Sub-components ──

const ACCENT_CLASSES = {
  emerald: {
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    border: "group-hover:border-emerald-500/40",
    glow: "group-hover:shadow-emerald-500/5",
    metric: "text-emerald-400",
    tag: "bg-emerald-500/10 text-emerald-400",
    icon: "text-emerald-400",
  },
  cyan: {
    badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    border: "group-hover:border-cyan-500/40",
    glow: "group-hover:shadow-cyan-500/5",
    metric: "text-cyan-400",
    tag: "bg-cyan-500/10 text-cyan-400",
    icon: "text-cyan-400",
  },
  indigo: {
    badge: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    border: "group-hover:border-indigo-500/40",
    glow: "group-hover:shadow-indigo-500/5",
    metric: "text-indigo-400",
    tag: "bg-indigo-500/10 text-indigo-400",
    icon: "text-indigo-400",
  },
};

const CATEGORY_ICON = {
  ERP: "🏢",
  Data: "📊",
  Frontend: "💻",
  Odoo: "⚙️",
  "UI/UX": "🎨",
  Design: "🖌️",
  Presentation: "📽️",
};

function MetricCard({ label, value, accentColor }) {
  const classes = ACCENT_CLASSES[accentColor] ?? ACCENT_CLASSES.cyan;

  return (
    <div className="flex flex-col">
      <span className={`text-lg font-black ${classes.metric}`}>{value}</span>
      <span className="text-xs text-slate-500">{label}</span>
    </div>
  );
}

function ToolPill({ tool }) {
  return (
    <span className="px-2 py-0.5 rounded text-xs bg-slate-800 text-slate-400 border border-slate-700/60">
      {tool}
    </span>
  );
}

function ProjectCard({ project, onExpand }) {
  const classes = ACCENT_CLASSES[project.accentColor] ?? ACCENT_CLASSES.cyan;

  return (
    <article
      className={`group bg-slate-900 border border-slate-800 rounded-2xl p-6 cursor-pointer transition hover:shadow-xl ${classes.border}`}
      onClick={() => onExpand(project.id)}
    >
      <div className="flex justify-between">
        <span className={`text-xs px-2 py-1 rounded border ${classes.badge}`}>
          {CATEGORY_ICON[project.category]} {project.category}
        </span>

        {project.featured && (
          <span className="text-xs text-slate-600">Featured</span>
        )}
      </div>

      <h3 className="text-white font-bold mt-3">{project.title}</h3>
      <p className="text-slate-500 text-xs">{project.subtitle}</p>

      <p className="text-slate-400 text-sm mt-2 line-clamp-3">
        {project.shortDescription}
      </p>

      <div className="grid grid-cols-3 gap-3 mt-4">
        {project.metrics?.map((m) => (
          <MetricCard key={m.label} {...m} accentColor={project.accentColor} />
        ))}
      </div>

      <div className="flex flex-wrap gap-1 mt-4">
        {project.tools.slice(0, 5).map((t) => (
          <ToolPill key={t} tool={t} />
        ))}
      </div>
    </article>
  );
}

// ── MODAL ──
function ProjectModal({ project, onClose }) {
  if (!project) return null;
  const classes = ACCENT_CLASSES[project.accentColor] ?? ACCENT_CLASSES.cyan;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />

      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <button onClick={onClose} className="absolute right-4 top-4 text-slate-400">
          ✕
        </button>

        <h2 className="text-2xl font-bold text-white">{project.title}</h2>
        <p className="text-slate-500">{project.subtitle}</p>

        <p className="text-slate-300 mt-4 whitespace-pre-line">
          {project.fullDescription}
        </p>

        <div className="mt-4">
          <h4 className="text-xs text-slate-500">Role</h4>
          <p className={classes.metric}>{project.role}</p>
        </div>

        <div className="mt-4">
          <h4 className="text-xs text-slate-500">Impact</h4>
          <p className="text-slate-300">{project.businessImpact}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tools.map((t) => (
            <ToolPill key={t} tool={t} />
          ))}
        </div>

        {/* LINKS */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.liveUrl && project.liveUrl !== "#" && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 text-xs bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 rounded-lg"
            >
              Live Project
            </a>
          )}

          {project.externalLinks?.map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 text-xs bg-slate-800 text-slate-300 border border-slate-700 rounded-lg"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── FILTER ──
function FilterButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm border ${
        active
          ? "bg-cyan-500/15 border-cyan-500/50 text-cyan-400"
          : "border-slate-800 text-slate-500"
      }`}
    >
      {label}
    </button>
  );
}

// ── MAIN ──
export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  // 🔥 FIX: توحيد Data Analysis
  const normalizeCategory = (cat) => {
    if (cat.includes("Data")) return "Data";
    return cat;
  };

  const filtered =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter(
          (p) => normalizeCategory(p.category) === normalizeCategory(activeCategory)
        );

  const expandedProject = projectsData.find((p) => p.id === expandedId);

  return (
    <section id="projects" className="bg-slate-950 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-black text-white mb-10">
          Projects
        </h2>

        <div className="flex gap-2 flex-wrap mb-8">
          {projectCategories.map((c) => (
            <FilterButton
              key={c}
              label={c}
              active={activeCategory === c}
              onClick={() => setActiveCategory(c)}
            />
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} onExpand={setExpandedId} />
          ))}
        </div>

        {expandedId && (
          <ProjectModal
            project={expandedProject}
            onClose={() => setExpandedId(null)}
          />
        )}
      </div>
    </section>
  );
}