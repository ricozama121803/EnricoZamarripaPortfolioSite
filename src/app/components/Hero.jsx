import { IconArrowDown, IconArrowUpRight, IconBrandGithub, IconBrandGitlab, IconBrandLinkedin, IconFileText } from "@tabler/icons-react";
import { LINKS, RESUME } from "../data/site";
import { Layer, ParallaxSection } from "./Parallax";

const SOCIALS = [
  ["GitHub", LINKS.github, IconBrandGithub],
  ["LinkedIn", LINKS.linkedin, IconBrandLinkedin],
  ["GitLab", LINKS.gitlab, IconBrandGitlab],
];

// Full-screen sunset poster. Each layer scrolls at its own speed: the sun sinks slowest, then the name,
// then the far hills, while the dark hills in front move with the page, so the scene opens up in depth.
function Poster() {
  return (
    <ParallaxSection pinned id="top" className="relative isolate min-h-[100svh] min-h-[640px] overflow-hidden bg-[#e13e54] sm:min-h-[760px]">
      {/* sky */}
      <div aria-hidden="true" className="absolute inset-0 -z-30 bg-[radial-gradient(circle_at_50%_58%,rgba(255,224,118,0.95)_0_4%,transparent_16%),linear-gradient(180deg,#571a9b_0%,#bd2a83_35%,#ff5b4c_69%,#f2a04e_100%)]">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(18,7,49,0.58),transparent_30%),linear-gradient(245deg,rgba(54,9,79,0.38),transparent_35%)]" />
      </div>

      {/* sun */}
      <div aria-hidden="true" className="absolute inset-x-0 top-[23%] -z-20 flex justify-center">
        <Layer speed={320} scale={0.15}
          className="aspect-square w-[clamp(280px,38vw,680px)] rounded-full bg-sun opacity-90 shadow-[0_0_80px_#ff9d54]" />
      </div>

      {/* name */}
      <Layer speed={240} fade className="absolute inset-x-[-10%] top-[20%] -z-10 sm:inset-x-[2.5%] sm:top-[17%]">
        <h1 className="poster scale-x-[0.92] text-center text-[28vw] leading-[0.7] tracking-[-0.085em] text-[#ffdf9d] [text-shadow:0_7px_0_#6d174c] sm:text-[clamp(7.2rem,20vw,23rem)] sm:leading-[0.63]">
          <span className="block">Enrico</span>
          <span className="block text-transparent [-webkit-text-stroke:clamp(2px,0.35vw,6px)_#ffcb86] [text-shadow:none]">Zamarripa</span>
        </h1>
      </Layer>

      {/* hills */}
      <Layer aria-hidden="true" speed={90} className="absolute -inset-x-[8%] -bottom-[10%] -z-10 h-[31%]">
        <div className="h-full w-full -rotate-3 rounded-t-[50%] bg-[#2e124b] opacity-75" />
      </Layer>

      <div aria-hidden="true" className="absolute -inset-x-[8%] -bottom-[7%] z-0 h-[22%] rotate-2 rounded-t-[50%] bg-[#0a0712]" />
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 z-10 opacity-20" />

      {/* caption */}
      <div className="absolute inset-x-[18px] bottom-6 z-20 flex items-end justify-between gap-4 text-white sm:inset-x-[4vw] sm:bottom-10">
        <p className="flex flex-col">
          <span className="poster mb-1.5 text-[1.65rem] leading-[0.9] tracking-[-0.03em] text-peach sm:text-[clamp(1.8rem,3vw,3.8rem)]">Software Developer</span>
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.13em] sm:text-xs">EE Student @ CSUF</span>
        </p>
        <a href="#projects" className="label flex shrink-0 items-center gap-3 border-b border-white/70 pb-2 transition-colors hover:border-peach hover:text-peach">
          <span className="hidden sm:inline">View projects</span>
          <IconArrowDown size={18} aria-hidden="true" />
          <span className="sr-only sm:hidden">View projects</span>
        </a>
      </div>
    </ParallaxSection>
  );
}

// The intro under the poster: bio, résumé and social links.
function Intro() {
  return (
    <ParallaxSection className="relative overflow-hidden bg-gradient-to-b from-[#0a0712] via-[#0a0712]/60 to-transparent px-[18px] py-20 sm:px-[5vw] sm:py-28">
      <Layer aria-hidden="true" speed={-160}
        className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full border border-white/10 shadow-[0_0_0_80px_rgba(255,255,255,0.025),0_0_0_160px_rgba(255,255,255,0.02)]" />
      <div className="relative mx-auto grid max-w-[1540px] items-end gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Layer speed={-40}>
          <p className="max-w-4xl text-xl leading-relaxed text-cream sm:text-[clamp(1.35rem,2.1vw,2rem)] sm:leading-[1.5]">
            CSUF Sophomore studying Electrical Engineering, and a Software Developer focused on building intuitive
            software. I bring hands-on experience across full-stack development, AWS, and modern DevOps practices.
            Currently building at AUTODCP, and always excited to keep learning and shipping.
          </p>
        </Layer>
        <div className="flex flex-wrap items-center gap-3 lg:justify-end">
          <a href={RESUME.pdf} target="_blank" rel="noopener noreferrer"
            className="pill border-peach bg-peach text-dusk-950 hover:border-white hover:bg-white">
            <IconFileText size={16} aria-hidden="true" /> Resume <IconArrowUpRight size={16} aria-hidden="true" />
          </a>
          {SOCIALS.map(([label, href, Icon]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
              className="grid h-[50px] w-[50px] place-items-center rounded-full border border-dusk-400 text-white transition-colors hover:border-peach hover:bg-peach hover:text-dusk-950">
              <Icon size={22} stroke={1.7} />
            </a>
          ))}
        </div>
      </div>
    </ParallaxSection>
  );
}

export default function Hero() {
  return (
    <>
      <Poster />
      <Intro />
    </>
  );
}
