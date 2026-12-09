import { useEffect, useState } from 'react';
import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react';
import { HERO_VISUAL_PATH, profile, socialLinks, type SocialLink } from '../data/portfolio';
import { hasValidExternalUrl } from '../utils/projects';

interface HeroSectionProps {
  onOpenResume: () => void;
  onPlaceholderNotice: (message: string) => void;
}

export function HeroSection({ onOpenResume, onPlaceholderNotice }: HeroSectionProps) {
  const [interestIndex, setInterestIndex] = useState(0);
  const [heroImageError, setHeroImageError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % profile.rotatingInterests.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const githubLink = socialLinks.find((item) => item.id === 'github');
  const linkedinLink = socialLinks.find((item) => item.id === 'linkedin');

  const renderSocialControl = (link: SocialLink | undefined, icon: 'github' | 'linkedin') => {
    if (!link) return null;
    const Icon = icon === 'github' ? Github : Linkedin;
    const isConfigured = hasValidExternalUrl(link.href);

    if (isConfigured) {
      return (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zinc-300 transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0"
        >
          <Icon className="h-4 w-4 text-zinc-400" aria-hidden="true" />
          <span>{link.label}</span>
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() =>
          onPlaceholderNotice(
            link.placeholderNote ?? `Update your ${link.label} URL in src/data/portfolio.ts.`,
          )
        }
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zinc-300 transition-colors duration-200 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Icon className="h-4 w-4 text-zinc-400" aria-hidden="true" />
        <span>{link.label}</span>
      </button>
    );
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Subtle obsidian atmospheric radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[560px] rounded-full bg-violet-600/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[420px] rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typography, Animated Interests, CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-zinc-400">
              <span>{profile.name}</span>
              <span aria-hidden="true" className="mx-2 text-zinc-600">
                ·
              </span>
              <span>BSc Data Science</span>
              <span aria-hidden="true" className="mx-2 text-zinc-600">
                ·
              </span>
              <span>{profile.location}</span>
            </p>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              {profile.headline}
            </h1>

            {/* Animated Interest Rotator */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-base sm:text-lg">
              <span className="text-zinc-400">Focused on</span>
              <div className="relative h-7 min-w-[260px] overflow-hidden sm:min-w-[310px]">
                <span
                  key={profile.rotatingInterests[interestIndex]}
                  className="animate-interest-enter absolute inset-0 font-medium text-violet-300"
                >
                  {profile.rotatingInterests[interestIndex]}
                </span>
              </div>
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-[1.0625rem]">
              {profile.description}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-violet-500"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-6 py-2.5 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.06] cursor-pointer"
              >
                <Download className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links Row */}
            <div className="mt-8 flex items-center gap-6 border-t border-white/[0.08] pt-6">
              {renderSocialControl(githubLink, 'github')}
              <span aria-hidden="true" className="text-zinc-700">
                /
              </span>
              {renderSocialControl(linkedinLink, 'linkedin')}
              <span aria-hidden="true" className="text-zinc-700">
                /
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-white truncate"
              >
                {profile.email}
              </a>
            </div>
          </div>

          {/* Right Column: Modern Developer-Inspired Visual */}
          <div className="flex flex-col lg:col-span-5">
            <div className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0d0f16]">
              {/* Top Visual Artwork */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0a0c12] lg:flex-1 lg:aspect-auto lg:min-h-[250px]">
                {!heroImageError ? (
                  <img
                    src={HERO_VISUAL_PATH}
                    alt="Minimalist obsidian geometric prism illuminated by violet and cobalt blue light"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#111422] via-[#0b0d14] to-[#17122a] p-8">
                    <span className="font-display text-lg font-medium text-zinc-300">
                      Data · Software · Ventures
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0f16] via-transparent to-transparent"
                />
              </div>

              {/* Restrained Developer Profile Specification Snippet */}
              <div className="glass-surface border-t border-white/[0.08] p-5 sm:p-6">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span className="font-mono text-zinc-300">profile.py</span>
                  <span>Mumbai · First Year</span>
                </div>
                <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
                  <code>
                    <span className="text-violet-400">builder</span> = {'{\n'}
                    {'  '}<span className="text-sky-300">&quot;name&quot;</span>: <span className="text-zinc-100">&quot;Yograj Yangali&quot;</span>,{'\n'}
                    {'  '}<span className="text-sky-300">&quot;degree&quot;</span>: <span className="text-zinc-100">&quot;BSc Data Science&quot;</span>,{'\n'}
                    {'  '}<span className="text-sky-300">&quot;core&quot;</span>: [<span className="text-zinc-100">&quot;Python&quot;</span>, <span className="text-zinc-100">&quot;SQL&quot;</span>, <span className="text-zinc-100">&quot;AI Tools&quot;</span>],{'\n'}
                    {'  '}<span className="text-sky-300">&quot;learning&quot;</span>: [<span className="text-zinc-100">&quot;NumPy&quot;</span>, <span className="text-zinc-100">&quot;Pandas&quot;</span>, <span className="text-zinc-100">&quot;JavaScript&quot;</span>]{'\n'}
                    {'}'}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
