import { SKILL_CATEGORIES } from "../data/skills";
import SkillLogo from "./SkillLogo";
import { Layer, ParallaxSection } from "./Parallax";

const [EXPERIENCE, ...CATEGORIES] = SKILL_CATEGORIES;

const glass = "border border-white/35 bg-white/[0.14] shadow-[0_20px_60px_-20px_rgba(48,17,54,0.55)] backdrop-blur-xl";

// The warm sunset band: a glowing sun and rings drift behind frosted-glass cards.
export default function Skills() {
  return (
    <ParallaxSection id="skills" className="relative isolate overflow-hidden bg-[linear-gradient(145deg,#ff914d_0%,#ea4d65_46%,#7629bd_100%)] px-[18px] py-24 text-[#180b1d] sm:px-[5vw] sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Layer speed={260} className="absolute -left-40 top-[8%] h-[440px] w-[440px] rounded-full bg-sun shadow-[0_0_80px_rgba(255,198,102,0.75)] sm:-left-24 sm:h-[620px] sm:w-[620px]" />
        <Layer speed={-220} rotate={30}
          className="absolute -bottom-40 -right-40 h-[560px] w-[560px] rounded-full border-2 border-[#451153]/25 shadow-[0_0_0_70px_rgba(69,17,83,0.06),0_0_0_140px_rgba(69,17,83,0.05)]" />
        <div className="grain absolute inset-0 opacity-25" />
      </div>

      <div className="mx-auto max-w-[1540px]">
        <Layer x={100}>
          <h2 className="poster text-[17vw] leading-[0.76] tracking-[-0.06em] sm:text-[clamp(4.7rem,8vw,9rem)]">
            Skills &amp; Experience
          </h2>
        </Layer>

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-[minmax(0,22rem)_1fr]">
          <Layer speed={-60} className={`${glass} self-start p-7`}>
            <h3 className="label text-[#301136]">{EXPERIENCE.title}</h3>
            <ul className="mt-5">
              {EXPERIENCE.items.map((item) => {
                const [role, company] = item.split(" @ ");
                return (
                  <li key={item} className="border-t border-[#180b1d]/40 py-5 last:border-b">
                    <p className="poster text-[2rem] leading-[0.9] tracking-[-0.03em]">{role}</p>
                    {company && <p className="mt-2 text-[0.7rem] font-bold uppercase tracking-[0.1em] opacity-70">{company}</p>}
                  </li>
                );
              })}
            </ul>
          </Layer>

          <Layer speed={40} className={`${glass} grid gap-x-8 gap-y-9 p-7 sm:grid-cols-2`}>
            {CATEGORIES.map((c) => (
              <div key={c.title}>
                <h3 className="label border-b border-[#180b1d]/30 pb-3 text-[#301136]">{c.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.items.map((i) => (
                    <li key={i}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/50 py-1.5 pl-2 pr-3.5 text-sm font-medium text-[#180b1d] transition-colors hover:bg-white/80">
                      <SkillLogo name={i} className="h-4 w-4" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Layer>
        </div>
      </div>
    </ParallaxSection>
  );
}
