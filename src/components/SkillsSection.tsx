import { useState } from 'react';
import { skillCategories, type SkillProficiency } from '../data/portfolio';

type SkillFilter = 'all' | SkillProficiency;

const FILTER_OPTIONS: { value: SkillFilter; label: string }[] = [
  { value: 'all', label: 'All Skills' },
  { value: 'proficient', label: 'Proficient' },
  { value: 'learning', label: 'Currently Learning' },
];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('all');

  const visibleCategories = skillCategories
    .map((category) => ({
      ...category,
      skills:
        activeFilter === 'all'
          ? category.skills
          : category.skills.filter((skill) => skill.level === activeFilter),
    }))
    .filter((category) => category.skills.length > 0);

  return (
    <section
      id="skills"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-400">Skills</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Technical foundation and active learning track.
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              A transparent view of the tools I work with comfortably today alongside the technologies I am actively studying.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter skills by proficiency"
            className="inline-flex self-start rounded-lg border border-white/[0.08] bg-[#0d0f16] p-1 md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const selected = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveFilter(option.value)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                    selected
                      ? 'bg-violet-600 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clear Legend (unboxed typography, never hue-only) */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-2">
            <span className="font-mono text-violet-300" aria-hidden="true">
              ■
            </span>
            <span>Proficient — Used regularly in coursework and builds</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="font-mono text-sky-400" aria-hidden="true">
              ◇
            </span>
            <span>Currently Learning — Actively practicing and deepening fluency</span>
          </span>
        </div>

        {/* Category Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#0d0f16] p-6 transition-colors duration-200 hover:border-white/[0.15]"
            >
              <h3 className="font-display text-lg font-semibold text-white">
                {category.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                {category.summary}
              </p>

              <ul className="mt-6 divide-y divide-white/[0.06] border-t border-white/[0.06]">
                {category.skills.map((skill) => {
                  const isLearning = skill.level === 'learning';
                  return (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <span className="font-medium text-zinc-100">
                        {skill.name}
                      </span>
                      <span
                        className={`font-mono text-xs whitespace-nowrap shrink-0 ${
                          isLearning ? 'text-sky-300' : 'text-violet-300'
                        }`}
                      >
                        <span aria-hidden="true" className="mr-1.5">
                          {isLearning ? '◇' : '■'}
                        </span>
                        {isLearning ? 'Learning' : 'Proficient'}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
