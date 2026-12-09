import { profile } from '../data/portfolio';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-violet-400">About Me</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Curious about data, driven by building practical products.
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-zinc-300">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Principles Column */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {profile.aboutPrinciples.map((item) => (
                <div key={item.index} className="py-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-violet-400 tabular-nums">
                      {item.index}.
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-zinc-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
