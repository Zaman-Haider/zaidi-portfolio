import risk from "./../risk.png";
import orbyte from "./../688e5e2cbd231604762009.jpg";
import MissionControl from "./../MissionControl .png";
import bikes from "./../bikes.png";
import busPlanner from "./../BusPlanner.png";
import StableappCloud from "./../StableappCloud.png";
import throttlehaus from "./../ThrottleHaus.png";
import wmza from "./../wmza.png"
import euphoria from "./../euphoria.png"
import poezabride from "./../poezabride.png"
import skylights from "./../skylights.png"
import { desklyDental, desklyHvac, desklyRealEstate, desklyUmbrella, n8nSystem, ndure, fashionNova, kith } from "../assets/projectImages"

const allProjects = [
  {
    id: 1,
    name: "Deskly AI for Dental",
    imageSrc: desklyDental,
    href: "https://deskly-dental.vercel.app/",
    used: "AI Voice Agent, LLM, Telephony, Calendar Booking",
    description: "AI receptionist for dental practices: answers calls 24/7, books/changes appointments, handles patient questions. Live demo line +1 (860) 474-8085.",
    flip: "flip-left",
    category: "ai",
    demoLine: "+1 (860) 474-8085"
  },
  {
    id: 2,
    name: "Deskly AI for HVAC",
    imageSrc: desklyHvac,
    href: "https://deskly-hvac.vercel.app/",
    used: "AI Voice Agent, LLM, Telephony, Dispatch Booking",
    description: "AI receptionist for HVAC companies: answers calls, qualifies jobs, books into calendar. Live demo line +1 (571) 571-1929.",
    flip: "flip-left",
    category: "ai",
    demoLine: "+1 (571) 571-1929"
  },
  {
    id: 3,
    name: "Deskly AI for Real Estate",
    imageSrc: desklyRealEstate,
    href: "https://deskly-real-estate.vercel.app/",
    used: "AI Call + SMS Agent, n8n, Groq LLM, Twilio",
    description: "AI ISA for real estate teams: instant call + text response to leads, 4-question qualification, showing booking, follow-up nurture.",
    flip: "flip-left",
    category: "ai"
  },
  {
    id: 4,
    name: "Deskly AI (Umbrella Platform)",
    imageSrc: desklyUmbrella,
    href: "https://deskly-ai.vercel.app/",
    used: "React/Vite, LLM Integration, Voice AI",
    description: "One AI receptionist platform covering Dental, HVAC, Real Estate and Home Services with live demos and booking.",
    flip: "flip-right",
    category: "ai"
  },
  {
    id: 5,
    name: "Real Estate Lead Automation System (n8n)",
    imageSrc: n8nSystem,
    href: "https://deskly-real-estate.vercel.app/",
    used: "n8n, Groq (gpt-oss-120b), Twilio, RentCast, Google Calendar",
    description: "5-workflow automation: lead intake + valuation, reply routing, Day 2/Day 5 nurture, listing + showing flow, monthly keep-in-touch. Built and tested system.",
    flip: "flip-right",
    category: "ai"
  },
  {
    id: 6,
    name: "Euphoria ",
    imageSrc: euphoria ,
    href: "https://euphoria.com.mx/",
    used: "ReactJS, GASP, framer Motion",
    description: "Korean Skincare, K-Beauty, Makeup, Hair Care, Perfumes",
    flip: "flip-left",
    category: "fullstack"
  },
  {
    id: 7,
    name: "Mission Control ",
    imageSrc: MissionControl ,
    href: "https://missioncontrol.co/",
    used: "ReactJS, Next.js, Sanity",
    description: "A branding agency and creative capital partner for high-growth startups",
    flip: "flip-left",
    category: "fullstack"
  },
   {
    id: 8,
    name: "ORBYTE-Design & development Studio ",
    imageSrc: orbyte ,
    href: "https://orbyte.studio/",
    used: "ReactJS, Next.js, Sanity, redux",
    description: "Global Design & development Studio",
    flip: "flip-left",
    category: "fullstack"
  },
  {
    id: 9,
    name: "Poezabride ",
    imageSrc: poezabride ,
    href: "https://poezabride.com/",
    used: "ReactJS, Nuxt.js, Anime.js, Tailwind CSS",
    description: "Luxury bridal design brand offering refined gowns with contemporary silhouettes and impeccable craftsmanship. An ode to quiet luxury and elegant simplicity.",
    flip: "flip-left",
    category: "fullstack"
  },
  {
    id: 10,
    name: "Risk Solved",
    imageSrc: risk,
    href: "https://www.risksolved.com/",
    used: "ReactJS, TailwindCSS, Styled-components",
    description: "Risk Solved is a global provider of insurance risk engineering management and data analytics software",
    flip: "flip-right",
    category: "fullstack"
  },
  {
    id: 11,
    name: "Skylights",
    imageSrc: skylights,
    href: "https://skylights.tech/",
    used: "WordPress Core, CSS3, MySql",
    description: "Agency specializing in creating immersive experiences through drone shows, video and laser mapping, lighting design, and high-impact formats.",
    flip: "flip-left",
    category: "wordpress"
  },
  {
    id: 12,
    name: "Bastion Cycles",
    imageSrc: bikes,
    href: "https://bastioncycles.com/",
    used: "WordPress Core, CSS3",
    description: "Bastion Cycles Manufacturing",
    flip: "flip-left",
    category: "wordpress"
  },
  {
    id: 13,
    name: "Stable",
    imageSrc: StableappCloud,
    href: "https://www.stableapp.cloud/",
    used: "WordPress Core, CSS3",
    description: "Discover Stable, your go-to solution for AWS cloud savings.",
    flip: "flip-right",
    category: "wordpress"
  },
  {
    id: 14,
    name: "busplanner",
    imageSrc: busPlanner,
    href: "https://busplanner.com/",
    used: "WordPress Core, CSS3",
    description: "A school bus service platform.",
    flip: "flip-right",
    category: "wordpress"
  },
  {
    id: 15,
    name: "Throttle Haus",
    imageSrc: throttlehaus,
    href: "https://throttlehaus.ca/",
    used: "WordPress,WooCommerce,PHP,MySQL,Stripe API,Vanilla JS,BEM CSS",
    description: "Custom WooCommerce theme with advanced product filtering, payment integration.",
    flip: "flip-right",
    category: "wordpress"
  },
  {
    id: 16,
    name: "WMZA",
    imageSrc: wmza,
    href: "https://www.wmza.co.nz/",
    used: "WordPress,PHP,MySQL,Google Maps API,AJAX,Custom Plugin",
    description: "Custom real estate plugin and theme with advanced property search, map integration, and mortgage calculator functionality",
    flip: "flip-right",
    category: "wordpress"
  },
  {
    id: 17,
    name: "NDURE",
    imageSrc: ndure,
    href: "https://www.ndure.com/",
    used: "Shopify, Liquid, Theme Development, Store Setup",
    description: "Complete Shopify store build for NDURE, a Pakistani footwear brand (men, women & kids shoes). Full store setup, theme build and launch.",
    flip: "flip-left",
    category: "shopify"
  },
  {
    id: 18,
    name: "Fashion Nova",
    imageSrc: fashionNova,
    href: "https://www.fashionnova.com/",
    used: "Shopify, Hydrogen/Oxygen, Theme Customization",
    description: "Theme customization work on Fashion Nova's Shopify storefront (headless Shopify / Hydrogen setup): layout and theme-level changes.",
    flip: "flip-right",
    category: "shopify"
  },
  {
    id: 19,
    name: "Kith",
    imageSrc: kith,
    href: "https://kith.com/",
    used: "Shopify, Liquid, Theme Customization",
    description: "Theme customization work on Kith's Shopify storefront: theme-level layout and styling changes for the fashion/lifestyle brand's online store.",
    flip: "flip-left",
    category: "shopify"
  },
];

// Projects ko categories mein divide karna
const aiProjects = allProjects.filter(p => p.category === "ai");
const fullStackProjects = allProjects.filter(p => p.category === "fullstack");
const wordpressProjects = allProjects.filter(p => p.category === "wordpress");
const shopifyProjects = allProjects.filter(p => p.category === "shopify");

// Reusable component for project cards
const ProjectCard = ({ project, index }) => (
  <div className="group relative border border-[var(--line)] bg-[var(--surface)]">
    {project.imageSrc ? (
      <div className="relative h-64 overflow-y-scroll scrollbar-hide border-b border-[var(--line)]">
        <img
          src={project.imageSrc}
          alt={project.name}
          className="w-full object-contain"
        />
        {project.demoLine && (
          <span className="absolute left-3 top-3 z-10 border border-[var(--line)] bg-[var(--surface)] px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--text)]">
            Live Demo
          </span>
        )}
      </div>
    ) : (
      <div className="relative flex h-64 flex-col items-center justify-center border-b border-[var(--line)] p-6 text-center">
        <h4 className="font-sans text-2xl font-bold">{project.name}</h4>
        {project.demoLine && (
          <span className="mt-3 border border-[var(--line)] bg-[var(--surface)] px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-widest">
            Live Demo
          </span>
        )}
      </div>
    )}

    <div className="p-5">
      <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
        [{String(index + 1).padStart(2, "0")}]
      </p>
      <h3 className="mt-2 font-sans text-xl font-bold leading-snug text-[var(--text)]">
        <a href={project.href} target="_blank" rel="noreferrer">
          {project.name}
        </a>
      </h3>
      <p className="mt-2 font-mono text-[13px] leading-6 text-[var(--muted)]">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.used.split(",").map((tag) => (
          <span
            key={tag.trim()}
            className="border border-[var(--line)] bg-[var(--chip-bg)] px-2 py-0.5 font-mono text-[11px] leading-5 text-[var(--muted)]"
          >
            {tag.trim()}
          </span>
        ))}
      </div>
      <a
        href={project.href}
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-block font-mono text-sm text-[var(--text)] underline decoration-[var(--line)] underline-offset-4 transition-colors hover:decoration-[var(--text)]"
      >
        View project ↗
      </a>
    </div>
  </div>
);

// Category Section Component
const ProjectSection = ({ number, title, projects }) => (
  <div className="mb-16">
    <h3 className="mb-8 font-mono text-sm font-bold uppercase tracking-widest text-[var(--text)]">
      [{number}] {title}
    </h3>
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {projects.map((project, i) => (
        <ProjectCard key={project.id} project={project} index={i} />
      ))}
    </div>
  </div>
);

export default function Projects() {
  return (
    <section id="projects" className="pt-20">
      <div className="flex items-center gap-4">
        <h2 className="shrink-0 font-mono text-sm font-bold uppercase tracking-widest text-[var(--text)]">
          Projects
        </h2>
        <div className="h-px flex-1 bg-[var(--line)]" />
      </div>

      <div className="mt-12">
        {/* AI Automation Projects Section */}
        <ProjectSection
          number="01"
          title="AI Automation Projects"
          projects={aiProjects}
        />

        {/* Full Stack Projects Section */}
        <ProjectSection
          number="02"
          title="Full Stack Projects"
          projects={fullStackProjects}
        />

        {/* WordPress Projects Section */}
        <ProjectSection
          number="03"
          title="WordPress Projects"
          projects={wordpressProjects}
        />

        {/* Shopify Projects Section */}
        <ProjectSection
          number="04"
          title="Shopify Projects"
          projects={shopifyProjects}
        />
      </div>
    </section>
  );
}