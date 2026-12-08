import pfp from "./../pfpData";
import { TypeAnimation } from "react-type-animation";
import Reveal from "./Reveal";

const stats = [
  { value: "5+", label: "Years of Experience" },
  { value: "17", label: "Projects" },
  { value: "Available", label: "Work Status", dot: true },
];

export default function Hero() {
  return (
    <section id="home" className="pt-4 lg:pt-10">
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-14">
        <Reveal variant="fade" className="w-[250px] max-w-full shrink-0">
          <img
            src={pfp}
            alt="Zaman Haider"
            className="hero-photo aspect-square h-auto w-full rounded-[4px] border border-black/20 object-cover"
          />
        </Reveal>
        <Reveal variant="up" delay={120} className="min-w-0">
          <h1 className="font-sans text-[64px] font-bold leading-[0.95] tracking-tight text-[var(--text)] sm:text-[72px]">
            Zaman
            <br />
            Haider
          </h1>
          <p className="mt-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text)]">
            <span className="inline-block h-px w-8 bg-[var(--text)]" />
            Full-Stack Developer
          </p>
          <p className="mt-3 font-mono text-sm text-[var(--muted)]">
            Pakistan · Remote
          </p>
          <p className="mt-5 font-mono text-base leading-8 text-[var(--text)]">
            <TypeAnimation
              sequence={[
                "I'm a Web Developer",
                2000,
                "I'm a Full Stack Developer",
                2000,
                "I'm an AI-Assisted Developer",
                2000,
                "I'm an AI Automation Developer",
                2000,
                "I'm a WordPress & Shopify Developer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </p>
          <p className="mt-6 font-mono text-sm leading-7 text-[var(--muted)]">
            I am a Fullstack developer with expertise in React, Next.js,
            Angular, Vue.js, node.js, Python, Django, Wordpress, Shopify. I
            build dynamic, responsive, and user-friendly web applications,
            focusing on performance and clean code. I also develop
            AI-assisted, building production software with Claude Code and
            modern LLM tools, breaking specs into small tasks, reviewing every
            change, and shipping in tested pull requests. Passionate about
            creating seamless user experiences and staying updated with modern
            technologies to deliver high-quality solutions. I also build AI
            automation systems: live AI receptionists for dental, HVAC and
            real estate businesses, plus n8n workflow automations.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <a
              href="mailto:syedzamanhaider8@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm text-[var(--text)] underline decoration-[var(--line)] underline-offset-4 transition-colors hover:decoration-[var(--text)]"
            >
              syedzamanhaider8@gmail.com
            </a>
            <a
              href="https://wa.me/923039943639"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm text-[var(--text)] underline decoration-[var(--line)] underline-offset-4 transition-colors hover:decoration-[var(--text)]"
            >
              WhatsApp
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal variant="up" delay={150}>
        <div className="mt-16 grid grid-cols-3 gap-6 border-y border-[var(--line)] py-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="flex items-center gap-2 font-sans text-[28px] font-bold leading-none text-[var(--text)] sm:text-[32px]">
                {stat.dot && (
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ background: 'var(--green)' }}
                  />
                )}
                {stat.value}
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
