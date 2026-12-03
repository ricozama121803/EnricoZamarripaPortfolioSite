"use client";
import { useEffect, useRef, useState } from "react";
import { IconBrandGithub, IconBrandGitlab, IconBrandLinkedin, IconArrowUpRight, IconCheck, IconCopy, IconFileText, IconMail } from "@tabler/icons-react";
import { EMAIL, LINKS, RESUME } from "../data/site";
import { Layer, ParallaxSection } from "./Parallax";

// copy text to the clipboard, falling back to a hidden textarea where the Clipboard API isn't available
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

const FOOTER_LINKS = [
  ["GitHub", LINKS.github, IconBrandGithub],
  ["LinkedIn", LINKS.linkedin, IconBrandLinkedin],
  ["GitLab", LINKS.gitlab, IconBrandGitlab],
  ["Resume", RESUME.pdf, IconFileText],
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    if (!(await copyText(EMAIL))) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ParallaxSection id="contact"
      className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_18%_86%,#ed4a78,transparent_35%),linear-gradient(140deg,#321168,#15101c_66%)] px-[18px] pb-9 pt-24 text-white sm:px-[6vw] sm:pb-14 sm:pt-28">
      <Layer aria-hidden="true" speed={-200}
        className="absolute -right-24 -top-40 -z-10 h-[550px] w-[550px] rounded-full border border-white/10 shadow-[0_0_0_80px_rgba(255,255,255,0.025),0_0_0_160px_rgba(255,255,255,0.02)]" />
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 -z-10 opacity-20" />

      <div className="mx-auto grid max-w-[1540px] items-end gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[8vw]">
        <div>
          <p className="mb-10 max-w-sm text-[0.95rem] leading-relaxed text-[#c5b6ca]">
            Have a question about a project or just want to say hi? Email is the fastest way to reach me.
          </p>
          <Layer speed={-90}>
            <h2 className="poster text-[30vw] leading-[0.8] tracking-[-0.06em] text-peach sm:text-[clamp(7rem,15vw,16rem)]">
              Let&apos;s talk
            </h2>
          </Layer>
        </div>

        <div className="relative">
          <a href={`mailto:${EMAIL}`}
            className="group flex items-center justify-between gap-4 border-y border-dusk-400 py-6 font-display text-[clamp(1.4rem,2.6vw,2.4rem)] font-extrabold uppercase leading-none transition-colors hover:text-peach">
            <span className="inline-flex items-center gap-3"><IconMail size={28} stroke={1.6} /> Email me</span>
            <IconArrowUpRight size={28} className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
          <button type="button" onClick={copy}
            className="flex w-full items-center justify-between gap-4 border-b border-dusk-400 py-5 text-left text-sm font-medium text-[#c5b6ca] transition-colors hover:text-white sm:text-base">
            <span aria-live="polite" className="break-all">{copied ? "Copied!" : EMAIL}</span>
            {copied ? <IconCheck size={20} className="shrink-0 text-peach" /> : <IconCopy size={20} className="shrink-0" />}
          </button>
          <div className="mt-8 flex flex-wrap gap-3">
            {FOOTER_LINKS.map(([label, href, Icon]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="pill border-dusk-400 text-white hover:border-peach hover:bg-peach hover:text-[#1a0e20]">
                <Icon size={18} stroke={1.7} /> {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <footer className="mx-auto mt-24 flex max-w-[1540px] items-center justify-between border-t border-white/10 pt-6 sm:mt-32">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-dusk-300">© {new Date().getFullYear()} Enrico Zamarripa</p>
      </footer>
    </ParallaxSection>
  );
}
