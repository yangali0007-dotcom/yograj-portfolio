import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#050608] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-base font-semibold text-white">
            {profile.name}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            © {year} {profile.name} · {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#education" className="transition-colors hover:text-white">
            Education
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-violet-300"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
