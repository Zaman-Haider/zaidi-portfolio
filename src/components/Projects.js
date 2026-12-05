import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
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
const ProjectCard = ({ project }) => (
  <div
    key={project.id}
    className="group relative ring-2 ring-base-300 bg-base-200 rounded-2xl shadow-xl"
    data-aos={
      project.flip === "flip-left" ? "flip-left" : "flip-right"
    }
  >
    {project.imageSrc ? (
      <div className="relative h-64 overflow-y-scroll scrollbar-hide rounded-md rounded-t-2xl">
        <img
          src={project.imageSrc}
          alt={project.name}
          className="w-full object-contain"
        />
        {project.demoLine && (
          <span className="badge badge-primary badge-lg absolute top-3 left-3 z-10">LIVE DEMO</span>
        )}

        <button className="fixed top-[45%] left-[45%] border-2 font-bold text-2xl text-black animate-bounce  border-black rounded-full w-10 h-10">
          ↓
        </button>
      </div>
    ) : (
      <div className="relative h-64 rounded-md rounded-t-2xl bg-gradient-to-br from-primary/20 via-base-300 to-secondary/20 flex flex-col items-center justify-center p-6 text-center">
        <h4 className="text-2xl font-bold mb-3">{project.name}</h4>
        {project.demoLine && (
          <span className="badge badge-primary badge-lg">LIVE DEMO</span>
        )}
      </div>
    )}

    <div className="mt-4 flex justify-between p-4">
      <div className="p-4">
        <h3 className="text-lg font-bold">
          <a href={project.href}>
            <span aria-hidden="true" className="absolute" />
            {project.name}
          </a>
        </h3>
        <p className="mt-1 mb-5 text-sm">{project.description}</p>
        <p className="text-sm font-medium">{project.used}</p>
      </div>
    </div>
    <a
      href={project.href}
      target="_blank"
      className="text-sm font-medium absolute right-2 bottom-2 animate-pulse"
      rel="noreferrer"
    >
      Visit Here!
    </a>
  </div>
);

// Category Section Component
const ProjectSection = ({ title, projects }) => (
  <div className="mb-16">
    <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl  mb-8">
      {title}
    </h2>
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-2 xl:gap-x-8">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  </div>
);

export default function Projects() {
  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);

  return (
    <div id="projects">
      <div className="mx-auto max-w-2xl px-6 py-24 sm:px-6 sm:py-32 lg:max-w-7xl lg:px-8">
        <p className="mt-2 text-4xl text-center font-bold tracking-tight sm:text-6xl underline">
          Browse my recent Projects
        </p>

        <div className="mt-16">
          {/* AI Automation Projects Section */}
          <ProjectSection 
            title="AI Automation Projects" 
            projects={aiProjects} 
          />

          {/* Full Stack Projects Section */}
          <ProjectSection 
            title=" Full Stack Projects" 
            projects={fullStackProjects} 
          />

          {/* WordPress Projects Section */}
          <ProjectSection 
            title=" WordPress Projects" 
            projects={wordpressProjects} 
          />

          {/* Shopify Projects Section */}
          <ProjectSection 
            title="Shopify Projects" 
            projects={shopifyProjects} 
          />
        </div>

        {/* <div className="mt-16 flex justify-center">
          <button className="btn btn-outline">View More</button>
        </div> */}
      </div>
    </div>
  );
}