import Image from "next/image";

// Plain #anchor links: each click is a browser history entry, so Back returns to where you were on the page
// instead of leaving the site.
const LINKS = [
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

// A frosted bar pinned across the top: the sunset shows through it as you scroll.
export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-40 border-y border-white/10 bg-dusk-950/70 backdrop-blur-xl sm:top-3">
      <div className="mx-auto flex h-16 max-w-[1540px] items-center justify-between px-[max(18px,4vw)] sm:h-[72px]">
        <a href="#top" aria-label="Enrico Zamarripa, back to top" className="group flex items-center gap-3">
          <Image src="/images/self.jpeg" alt="" width={100} height={100} priority
            className="h-10 w-10 rounded-full object-cover ring-2 ring-peach/80 ring-offset-2 ring-offset-dusk-950 transition-transform duration-300 group-hover:scale-105" />
          <span className="label hidden text-white sm:block">Enrico Zamarripa</span>
        </a>
        <ul className="flex items-center gap-5 sm:gap-[clamp(28px,4vw,64px)]">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href}
                className="label relative text-white/80 transition-colors after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-0 after:bg-white after:transition-all after:duration-200 hover:text-white hover:after:w-full">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
