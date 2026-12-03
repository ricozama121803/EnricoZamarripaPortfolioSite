"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import { IconArrowUpRight, IconBarrierBlock, IconBrandGithub, IconDownload, IconExternalLink, IconTerminal2 } from "@tabler/icons-react";
import { projectsData, projectGroups } from "../data/projects";
import SkillLogo from "./SkillLogo";
import { Layer, ParallaxSection } from "./Parallax";

const CATEGORIES = ["All", "Web", "CLI", "Games", "Extensions"];

// These lead the list, in this order; these close it out, in this order; everything else sits between them,
// newest first.
const PINNED_FIRST = ["UmbraFlow", "ProfSpot | CSUF", "¡Pnch!", "Snap Shelf"];
const PINNED_LAST = ["Film Fest Scraper", "QuizzAI", "Statics Playground"];
// ProfSpot | UIUC sorts as if it were as new as ProfSpot | CSUF (id 9): the two swapped places
const SORT_AS = { "ProfSpot | UIUC": 9 };
const rank = (p) => {
  if (PINNED_FIRST.includes(p.title)) return [0, PINNED_FIRST.indexOf(p.title)];
  if (PINNED_LAST.includes(p.title)) return [2, PINNED_LAST.indexOf(p.title)];
  return [1, -(SORT_AS[p.title] ?? p.order)];
};
const byRank = (a, b) => {
  const [ga, ia] = rank(a), [gb, ib] = rank(b);
  return ga - gb || ia - ib;
};

// The full list: loose projects plus each group as one card (placed by its newest member).
function buildList() {
  const loose = projectsData.filter((p) => !p.group).map((p) => ({ ...p, key: `p-${p.id}`, order: p.id }));
  const groups = projectGroups
    .map((g) => {
      const members = projectsData.filter((p) => p.group === g.id).sort((a, b) => b.id - a.id);
      const tech = [...new Set(members.flatMap((m) => m.tech || []))];
      return { ...g, members, tech, key: `g-${g.id}`, order: members[0]?.id ?? 0 };
    })
    .filter((g) => g.members.length);
  return [...loose, ...groups].sort(byRank);
}

const action = "pill border-dusk-500 text-white hover:border-orchid hover:bg-orchid hover:text-dusk-950";

// deployed somewhere real, not just a link back to the repo
const isLive = (p) => !p.notLive && Boolean(p.previewUrl) && p.previewUrl !== p.gitUrl;

function Links({ gitUrl, previewUrl, downloadUrl, notLive }) {
  const live = isLive({ gitUrl, previewUrl, notLive });
  return (
    <div className="mt-auto flex flex-wrap gap-2.5 pt-7">
      <a href={gitUrl} target="_blank" rel="noopener noreferrer" className={action}><IconBrandGithub size={15} /> Code <IconArrowUpRight size={14} /></a>
      {live && <a href={previewUrl} target="_blank" rel="noopener noreferrer" className={action}><IconExternalLink size={15} /> Live <IconArrowUpRight size={14} /></a>}
      {downloadUrl && <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className={action}><IconDownload size={15} /> Download</a>}
    </div>
  );
}

const IMAGE_SIZES = "(min-width: 1280px) 500px, (min-width: 768px) 50vw, 100vw";
const badge = "label absolute top-5 inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.68rem] shadow";

function Card({ item }) {
  const group = Boolean(item.members);
  return (
    <ParallaxSection as="article"
      className="group flex h-full flex-col overflow-hidden border border-dusk-600 bg-dusk-800 transition duration-200 hover:-translate-y-1.5 hover:border-[#aa82b8]">
      <div className="relative aspect-[16/11] overflow-hidden bg-dusk-700">
        {group ? (
          <div className="grid h-full grid-cols-3 grid-rows-2 gap-px">
            {item.members.slice(0, 6).map((m) => (
              <div key={m.id} className="relative overflow-hidden">
                <Image src={m.image} alt="" fill sizes="(min-width: 1280px) 170px, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            ))}
          </div>
        ) : (
          // the screenshot is taller than its window and drifts against the scroll
          <Layer speed={50} className="absolute -inset-y-[8%] inset-x-0">
            <Image src={item.image} alt={`${item.title} screenshot`} fill sizes={IMAGE_SIZES}
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
          </Layer>
        )}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(12,9,15,0.8))]" />
        {item.inProgress && (
          <span className={`${badge} left-5 bg-amber-400 text-amber-950`}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-amber-900/60" />
              <span className="relative h-2 w-2 rounded-full bg-amber-900" />
            </span>
            In progress
          </span>
        )}
        {item.underConstruction && (
          <span className={`${badge} left-5 bg-orange-500 text-orange-950`}>
            <IconBarrierBlock size={14} stroke={2.2} />
            Under construction
          </span>
        )}
        {isLive(item) && (
          <a href={item.previewUrl} target="_blank" rel="noopener noreferrer" aria-label={`${item.title} is live: open it`}
            className={`${badge} right-5 border border-emerald-400/70 bg-dusk-950/80 text-emerald-300 backdrop-blur transition hover:border-emerald-300 hover:text-emerald-200`}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Live
          </a>
        )}
        <div className="absolute bottom-5 left-5 flex flex-wrap items-center gap-2">
          {item.tag.map((t) => (
            <span key={t} className="label inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-dusk-950/30 px-3.5 py-2 text-[0.68rem] text-white backdrop-blur-sm">
              {t === "CLI" && <IconTerminal2 size={13} aria-hidden="true" />}
              {t}
            </span>
          ))}
          {group && <span className="label text-[0.68rem] text-white/80">{item.members.length} games</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="poster text-[clamp(2.2rem,3.2vw,3.2rem)] leading-[0.85] text-orchid">{item.title}</h3>
        <p className="mt-4 text-[0.92rem] leading-[1.75] text-dusk-200">{item.description}</p>
        {group && <p className="label mt-4 text-[0.68rem] leading-relaxed text-dusk-300">{item.members.map((m) => m.title).join(" · ")}</p>}
        {item.tech?.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {item.tech.slice(0, 6).map((t) => (
              <span key={t} title={t} className="grid h-9 w-9 place-items-center rounded-full border border-dusk-600 bg-dusk-700/60">
                <SkillLogo name={t} className="h-[18px] w-[18px]" />
              </span>
            ))}
          </div>
        )}
        <Links gitUrl={item.gitUrl} previewUrl={item.previewUrl} downloadUrl={item.downloadUrl} notLive={item.notLive} />
      </div>
    </ParallaxSection>
  );
}

export default function Projects() {
  const all = useMemo(buildList, []);
  const [category, setCategory] = useState("All");

  // under "Games" the 3DS games are listed one by one; everywhere else they're one card
  const shown = useMemo(() => {
    if (category === "All") return all;
    if (category === "Games") {
      return projectsData.filter((p) => p.tag.includes("Games")).sort((a, b) => b.id - a.id).map((p) => ({ ...p, key: `p-${p.id}` }));
    }
    return all.filter((p) => !p.members && p.tag.includes(category));
  }, [all, category]);

  const count = (c) => (c === "All" ? all.length : projectsData.filter((p) => p.tag.includes(c)).length);

  return (
    <ParallaxSection id="projects" className="relative overflow-hidden px-[18px] pb-24 pt-20 sm:px-[5vw] sm:pb-28 sm:pt-32">
      <div className="mx-auto max-w-[1540px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Layer x={-120}>
            <h2 className="poster text-[25vw] leading-[0.72] tracking-[-0.06em] text-white sm:text-[clamp(5.2rem,11vw,11rem)]">Projects</h2>
          </Layer>
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 lg:justify-end">
            {CATEGORIES.map((c) => (
              <button
                key={c} type="button" onClick={() => setCategory(c)} aria-pressed={category === c}
                className={`pill ${
                  category === c ? "border-lilac bg-lilac text-dusk-950" : "border-dusk-500 text-white/80 hover:border-lilac hover:text-white"
                }`}
              >
                {c === "CLI" && <IconTerminal2 size={15} aria-hidden="true" />}
                {c} <span className={category === c ? "text-dusk-950/60" : "text-lilac"}>{count(c)}</span>
              </button>
            ))}
          </div>
        </div>
        <ul className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((item) => (
            <li key={item.key}><Card item={item} /></li>
          ))}
        </ul>
      </div>
    </ParallaxSection>
  );
}
