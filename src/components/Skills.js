import Reveal from "./Reveal";

const core = [
  { name: "JavaScript", value: 90 },
  { name: "TypeScript", value: 75 },
  { name: "Python", value: 80 },
  { name: "C#", value: 50 },
  { name: "PHP", value: 65 },
];

const frameWorks = [
  { name: "HTML", value: 95 },
  { name: "CSS", value: 95 },
  { name: "WordPress", value: 90 },
  { name: "PHP", value: 90 },
  { name: "React.js", value: 80 },
  { name: "Vue.js", value: 75 },
  { name: "Angular", value: 70 },
  { name: "Next.js", value: 80 },
  { name: "Django", value: 80 },
  { name: "Django REST Framework", value: 75 },
  { name: "HTMX", value: 70 },
  { name: "Tailwind CSS", value: 80 },
  { name: "Bootstrap 5", value: 60 },
  { name: "Material UI", value: 60 },
  { name: "SASS", value: 60 },
  { name: "Styled Components", value: 60 },
  { name: "Chakra UI", value: 60 },
  { name: "Shopify", value: 75 },
  { name: "WooCommerce", value: 85 },
  { name: "Shopify Liquid", value: 70 },
];

const automationPlatforms = [
  { name: "GoHighLevel" },
  { name: "Zapier" },
  { name: "Make.com" },
];

const operatingSystem = [
  { name: "Windows", value: 60 },
  { name: "Linux Ubuntu", value: 90 },
];

const otherTechnologies = [
  { name: "Git & GitHub", value: 80 },
  { name: "MongoDB", value: 60 },
  { name: "Node.js", value: 50 },
  { name: "Express.js", value: 40 },
  { name: "SQL", value: 40 },
  { name: "PostgreSQL", value: 65 },
  { name: "Claude Code (AI-Assisted Development)", value: 90 },
  { name: "AI Automation & LLM Integration", value: 85 },
  { name: "REST APIs", value: 85 },
  { name: "Docker", value: 60 },
  { name: "Redis", value: 55 },
  { name: "Celery", value: 55 },
  { name: "Cloud Deployment (AWS / Vercel)", value: 70 },
  { name: "Firebase", value: 40 },
  { name: "n8n Automation", value: 85 },
  { name: "LLM APIs: OpenAI / Groq", value: 85 },
  { name: "Twilio & Voice AI", value: 75 },
  { name: "Prompt Engineering", value: 80 },
];

const groups = [
  { title: "Core Programming Languages", skills: core },
  { title: "Front-end Development", skills: frameWorks },
  { title: "Automation Platforms", skills: automationPlatforms },
  { title: "Other Technologies", skills: otherTechnologies },
  { title: "Operating Systems", skills: operatingSystem },
];

export default function Skills() {
  return (
    <section id="skills" className="pt-20">
      <Reveal variant="left">
        <div className="flex items-center gap-4">
          <h2 className="shrink-0 font-mono text-sm font-bold uppercase tracking-widest text-[var(--text)]">
            Skills
          </h2>
          <div className="h-px flex-1 bg-[var(--line)]" />
        </div>
      </Reveal>

      {/* Masonry-style two-column layout: each card is only as tall as its
          own content (no row stretching, no fixed heights), with one even
          24px gap between every card. break-inside-avoid keeps a card
          from splitting across columns. */}
      <div className="mt-10 columns-1 gap-6 lg:columns-2">
        {groups.map((group, i) => (
          <Reveal
            key={group.title}
            variant="up"
            delay={(i % 2) * 90}
            className="mb-6 break-inside-avoid"
          >
            <div className="border border-[var(--line)] bg-[var(--surface)] p-6">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
                [{String(i + 1).padStart(2, "0")}]
              </p>
              <h3 className="mt-2 font-sans text-xl font-bold text-[var(--text)]">
                {group.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="border border-[var(--line)] bg-[var(--chip-bg)] px-2.5 py-1 font-mono text-[12px] leading-5 text-[var(--text)]"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
