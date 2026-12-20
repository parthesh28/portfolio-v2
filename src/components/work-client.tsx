'use client'
import { useState, KeyboardEvent } from 'react'
import Link from 'next/link'

const projects = [
  {
    type: 'project',
    title: 'procall',
    description: 'an enterprise automotive recall execution, population mapping, and campaign duration forecasting platform. built on a decoupled two-tier architecture with a django web portal, a standalone fastapi backend, a postgresql console cli, and an ml forecasting pipeline.',
    tags: ['fastapi', 'django', 'postgresql', 'ml'],
    links: { github: 'https://github.com/parthesh28/procall', live: undefined },
    status: 'dec 2026',
  },
  {
    type: 'project',
    title: 'printf',
    description: 'a printing utility which comprises three components: an android app for ordering, a restful api, and a rust daemon that interfaces directly with native print apis to execute jobs.',
    tags: ['rust', 'react native', 'hono'],
    links: { github: 'https://github.com/thenarcode/printf-app', live: 'https://print-f.top' },
    status: 'jan 2025',
  },
  {
    type: 'project',
    title: 'pulp',
    description: 'a text sharing platform available across three interfaces. the api powers a next.js web app, a cli tool, and a vs code extension allowing devs to share code directly from their editor.',
    tags: ['next.js', 'go', 'hono'],
    links: { github: 'https://github.com/thenarcode/pulp_ui', live: 'https://pulpx.vercel.app' },
    status: 'jun 2023',
  },
];

const experiences = [
  {
    type: 'experience',
    title: 'systems engineer @ tcs',
    description: 'joined tata consultancy services as a systems engineer. completed comprehensive python training covering object-oriented programming (oop), backend development with django and fastapi, postgresql database design, and logical problem solving.',
    tags: ['django', 'fastapi', 'postgresql'],
    links: { github: undefined, live: 'https://www.tcs.com' },
    status: 'oct 2026 - present',
  },
  {
    type: 'experience',
    title: 'claude certified architect - professional',
    description: 'earned the claude certified architect – professional credential issued by anthropic. validated skills in designing and leading enterprise-scale claude deployments, integration architecture, context engineering, system evaluation and optimization, and ai governance.',
    tags: ['architecture', 'context engineering', 'governance'],
    links: { github: undefined, live: 'https://www.credly.com/badges/813a706f-9c11-462d-8fb7-080110095489' },
    status: 'nov 2026',
  },
  {
    type: 'experience',
    title: 'claude certified developer - professional',
    description: 'earned the claude certified developer – professional credential issued by anthropic. validated accountability for production claude systems including durable multi-agent orchestration, retrieval integrations, release-gating llm evaluations, cost/latency optimization, and agent security.',
    tags: ['multi-agent', 'llm evals', 'security'],
    links: { github: undefined, live: 'https://www.credly.com/badges/5a984be0-3024-416d-92d0-2ea35a041d6b' },
    status: 'nov 2026',
  },
];

type WorkItem = (typeof projects)[number] | (typeof experiences)[number];

/** Render a single work card body, optionally as an inert invisible height sizer. */
function WorkCardContent({
  item,
  index,
  isGhost = false,
}: {
  item: WorkItem;
  index: number;
  isGhost?: boolean;
}) {
  const isProject = item.type === 'project';
  const liveLabel = item.links?.live?.includes('credly.com')
    ? 'verify'
    : isProject
      ? 'live'
      : 'visit org';
  const linkClass =
    'brutalist px-2.5 py-1 text-[clamp(12px,1.7dvh,14px)] md:text-sm font-bold !no-underline select-none';

  return (
    <div
      aria-hidden={isGhost || undefined}
      className={`[grid-area:1/1] flex flex-col ${
        isGhost ? 'invisible pointer-events-none select-none' : ''
      }`}
    >
      <header className="flex justify-between items-center mb-3 border-b-2 border-current pb-2.5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-current" aria-hidden="true" />
          <span className="text-[clamp(12px,1.7dvh,14px)] md:text-sm font-bold">
            {isProject ? 'project' : 'record'}_0{index + 1}
          </span>
        </div>
        <span className="text-[clamp(12px,1.7dvh,14px)] md:text-sm font-semibold">{item.status}</span>
      </header>

      {isGhost ? (
        <p className="text-[clamp(20px,2.4dvh,24px)] md:text-2xl font-bold mb-2">{item.title}</p>
      ) : (
        <h2 className="text-[clamp(20px,2.4dvh,24px)] md:text-2xl font-bold mb-2">{item.title}</h2>
      )}

      <p className="text-[clamp(14px,1.9dvh,16px)] md:text-base leading-relaxed font-medium opacity-90">
        {item.description}
      </p>

      <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="border border-current px-2 py-0.5 text-[clamp(12px,1.7dvh,14px)] md:text-sm font-bold"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2.5 shrink-0 ml-auto">
          {item.links?.github &&
            (isGhost ? (
              <span className={linkClass}>code</span>
            ) : (
              <Link href={item.links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                code
              </Link>
            ))}
          {item.links?.live &&
            (isGhost ? (
              <span className={linkClass}>{liveLabel}</span>
            ) : (
              <Link href={item.links.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {liveLabel}
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}

export default function WorkClient() {
  const [activeTab, setActiveTab] = useState<'projects' | 'experience'>('projects');
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentList = activeTab === 'projects' ? projects : experiences;
  const currentItem = currentList[currentIndex];

  const handleTabChange = (tab: 'projects' | 'experience') => {
    if (tab === activeTab) return;
    setActiveTab(tab);
    setCurrentIndex(0);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, tab: 'projects' | 'experience') => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      handleTabChange(tab === 'projects' ? 'experience' : 'projects');
    }
  };

  const next = () => setCurrentIndex((i) => (i + 1) % currentList.length);
  const prev = () => setCurrentIndex((i) => (i - 1 + currentList.length) % currentList.length);

  return (
    <main
      id="main-content"
      className="relative z-10 flex-1 min-h-0 w-full overflow-y-auto px-4 py-2 flex"
    >
      <div className="my-auto mx-auto w-full max-w-[92vw] md:max-w-3xl">

        <h1 className="text-[clamp(24px,3dvh,28px)] md:text-4xl font-bold mb-4">proof of work</h1>

        {/* Tab row */}
        <div role="tablist" aria-label="work categories" className="flex items-end relative z-20 top-[2px]">
          {(['projects', 'experience'] as const).map((tab) => {
            const isSelected = activeTab === tab;
            return (
              <button
                key={tab}
                id={`tab-${tab}`}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${tab}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => handleTabChange(tab)}
                onKeyDown={(e) => handleKeyDown(e, tab)}
                className={`px-4 py-2 md:px-6 md:py-2.5 cursor-pointer font-bold text-[clamp(14px,1.9dvh,16px)] md:text-base ${
                  isSelected ? 'brutalist z-20 pb-[12px] md:pb-[14px]' : 'tab z-0'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Card panel */}
        <div
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="w-full relative mb-8"
        >
          <div className="brutalist relative p-4 pb-7 md:p-6 md:pb-8 grid z-10">
            {/* Hidden sizers keep card height consistent within the active tab */}
            {currentList.map((item, idx) => (
              <WorkCardContent
                key={`sizer-${item.type}-${item.title}`}
                item={item}
                index={idx}
                isGhost
              />
            ))}
            <WorkCardContent item={currentItem} index={currentIndex} />
          </div>

          {/* Pagination */}
          <div className="absolute -bottom-4 inset-x-0 flex justify-center items-center gap-3 z-20">
            <button
              aria-label={`previous ${activeTab === 'projects' ? 'project' : 'experience'}`}
              onClick={prev}
              className="brutalist cursor-pointer w-9 h-9 md:w-10 md:h-10 flex items-center justify-center font-bold text-sm select-none"
            >
              <span aria-hidden="true">&lt;</span>
            </button>

            <div
              className="brutalist flex gap-2 px-3 py-2"
              role="group"
              aria-label={`Item ${currentIndex + 1} of ${currentList.length}`}
            >
              {currentList.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`go to ${activeTab === 'projects' ? 'project' : 'experience'} ${idx + 1}`}
                  aria-current={idx === currentIndex ? 'true' : undefined}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 bg-current cursor-pointer ${idx === currentIndex ? 'opacity-100' : 'opacity-25'}`}
                />
              ))}
            </div>

            <button
              aria-label={`next ${activeTab === 'projects' ? 'project' : 'experience'}`}
              onClick={next}
              className="brutalist cursor-pointer w-9 h-9 md:w-10 md:h-10 flex items-center justify-center font-bold text-sm select-none"
            >
              <span aria-hidden="true">&gt;</span>
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}