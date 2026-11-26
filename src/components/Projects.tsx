import React from 'react';
import {
  FileSpreadsheet,
  BookOpen,
  MapPinned,
  ArrowUpRight,
} from 'lucide-react';
import { contentEN } from '../data/en';
import { contentPL } from '../data/pl';
import type { ProjectVisualType, ProjectItem } from '../types/projects';

interface ProjectsProps {
  currentLang: 'EN' | 'PL';
}

export const Projects: React.FC<ProjectsProps> = ({ currentLang }) => {
  const t = currentLang === 'EN' ? contentEN.projects : contentPL.projects;

  const renderVisualHeader = (
    visual: ProjectVisualType,
    number: string,
    category: string
  ) => {
    const getVisualDetails = () => {
      switch (visual) {
        case 'spreadsheet':
          return {
            Icon: FileSpreadsheet,
            caption: 'fx = FORMULA',
            texture: (
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-65 group-hover:opacity-90 transition-opacity duration-500"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern
                    id="excelGrid"
                    width="36"
                    height="22"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 36 0 L 0 0 0 22"
                      fill="none"
                      stroke="#C5A059"
                      strokeWidth="0.6"
                      strokeOpacity="0.18"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#excelGrid)" />
                <rect
                  x="144"
                  y="44"
                  width="36"
                  height="22"
                  fill="rgba(197,160,89,0.14)"
                  stroke="#C5A059"
                  strokeWidth="1"
                  strokeOpacity="0.55"
                />
                <rect
                  x="180"
                  y="66"
                  width="36"
                  height="22"
                  fill="rgba(197,160,89,0.08)"
                  stroke="#C5A059"
                  strokeWidth="0.75"
                  strokeOpacity="0.35"
                />
              </svg>
            ),
          };

        case 'vocabulary':
          return {
            Icon: BookOpen,
            caption: 'LEXICON · B2–C1 · 150+',
            texture: (
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-60 group-hover:opacity-85 transition-opacity duration-500"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line
                  x1="120"
                  y1="56"
                  x2="280"
                  y2="56"
                  stroke="#C5A059"
                  strokeWidth="0.75"
                  strokeDasharray="4 6"
                  strokeOpacity="0.5"
                />
                <line
                  x1="90"
                  y1="76"
                  x2="310"
                  y2="76"
                  stroke="#C5A059"
                  strokeWidth="0.75"
                  strokeOpacity="0.45"
                />
                <line
                  x1="140"
                  y1="96"
                  x2="290"
                  y2="96"
                  stroke="#C5A059"
                  strokeWidth="0.6"
                  strokeOpacity="0.35"
                />
                <circle
                  cx="230"
                  cy="76"
                  r="2.2"
                  fill="#C5A059"
                  fillOpacity="0.6"
                />
              </svg>
            ),
          };

        case 'topographic':
          return {
            Icon: MapPinned,
            caption: '3 AI MODELS · ROUTE ANALYSIS',
            texture: (
              <svg
                className="absolute -right-2 -bottom-4 w-64 h-36 pointer-events-none opacity-60 group-hover:opacity-85 transition-opacity duration-500"
                viewBox="0 0 200 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M 10 100 Q 50 40 100 70 T 190 30"
                  stroke="#C5A059"
                  strokeWidth="0.85"
                  strokeOpacity="0.35"
                />
                <path
                  d="M 20 110 Q 70 50 120 85 T 195 50"
                  stroke="#C5A059"
                  strokeWidth="0.9"
                  strokeOpacity="0.5"
                />
                <path
                  d="M 35 120 Q 90 65 140 95 T 200 70"
                  stroke="#C5A059"
                  strokeWidth="1"
                  strokeOpacity="0.65"
                />
                <path
                  d="M 60 120 Q 110 80 155 105 T 200 90"
                  stroke="#C5A059"
                  strokeWidth="0.6"
                  strokeOpacity="0.4"
                />
              </svg>
            ),
          };
      }
    };

    const { Icon, caption, texture } = getVisualDetails();

    return (
      <div className="relative w-full h-28 sm:h-32 overflow-hidden border-b border-(--color-decor)/25 bg-linear-to-b from-(--color-decor)/9 via-(--color-decor)/3 to-transparent flex flex-col justify-between p-5 sm:p-6 transition-colors duration-500 group-hover:border-(--color-decor)/45 group-hover:from-(--color-decor)/[0.14]">
        {texture}

        {/* Subtle dark scrim for crisp contrast of foreground metadata */}
        <div
          className="absolute inset-0 bg-linear-to-r from-(--color-main)/70 via-(--color-main)/30 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Top Row: Number + Category on left, Icon Medallion on right */}
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 min-w-0">
            <span className="text-xs font-mono font-semibold text-(--color-decor) shrink-0">
              {number}
            </span>
            <span className="w-3 h-px bg-(--color-decor)/50 shrink-0" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-normal text-(--color-text)/85 truncate">
              {category}
            </span>
          </div>

          <div
            className="w-10 h-10 rounded-full border border-(--color-decor)/40 bg-(--color-main)/80 backdrop-blur-sm flex items-center justify-center text-(--color-decor) shrink-0 transition-colors duration-500 group-hover:border-(--color-decor)/80 group-hover:bg-(--color-decor)/15 shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            aria-hidden="true"
          >
            <Icon size={18} strokeWidth={1.6} />
          </div>
        </div>

        {/* Bottom Row: Subtle editorial motif label */}
        <div className="relative z-10">
          <span className="text-[11px] font-mono text-(--color-decor)/80 uppercase">
            {caption}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative w-full py-16 sm:py-20 md:py-24 lg:py-28 border-t border-(--color-decor)/15 overflow-hidden scroll-mt-20 sm:scroll-mt-24"
    >
      {/* Ambient background glow */}
      <div
        className="absolute top-1/3 right-1/4 w-120 h-120 rounded-full bg-[radial-gradient(circle,rgba(197,160,89,0.04)_0%,transparent_70%)] blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-px bg-(--color-decor)/60" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.12em] text-(--color-decor) font-medium">
              {t.eyebrow}
            </span>
          </div>

          {/* Heading */}
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.18] tracking-normal text-(--color-text)"
          >
            {t.title}
          </h2>

          {/* Subtitle */}
          <p className="mt-5 text-sm sm:text-base font-light leading-relaxed text-(--color-text)/75">
            {t.subtitle}
          </p>
        </div>

        {/* PROJECTS GRID: 1 col on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {t.items.map((project: ProjectItem, index: number) => {
            const isLastOdd = index === 2;

            return (
              <article
                key={project.id}
                className={`group relative flex flex-col justify-between rounded-md border border-(--color-decor)/40 bg-(--color-main)/75 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.45)] overflow-hidden transition-[border-color,background-color,box-shadow] duration-500 hover:border-(--color-decor)/75 hover:bg-[#141210]/90 hover:shadow-[0_12px_36px_rgba(0,0,0,0.6),0_0_24px_-6px_rgba(197,160,89,0.18)] ${
                  isLastOdd
                    ? 'md:col-span-2 lg:col-span-1 md:max-w-md md:mx-auto lg:max-w-none w-full'
                    : ''
                }`}
              >
                {/* Top 1px Champagne Gold Specular Hairline */}
                <div
                  className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-(--color-decor)/60 to-transparent group-hover:via-(--color-decor) transition-colors duration-500 pointer-events-none z-20"
                  aria-hidden="true"
                />

                {/* TOP SECTION: Visual Header + Editorial Content */}
                <div className="flex-1 flex flex-col">
                  {renderVisualHeader(
                    project.visual,
                    project.number,
                    project.category
                  )}

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 lg:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Project Title */}
                      <h3 className="text-xl sm:text-[1.35rem] font-normal leading-snug tracking-normal text-(--color-text) group-hover:text-white transition-colors duration-500">
                        {project.title}
                      </h3>

                      {/* Subtle 1px Champagne Accent Rule */}
                      <div
                        className="mt-3 w-10 h-px bg-(--color-decor)/50 group-hover:bg-(--color-decor) transition-colors duration-500"
                        aria-hidden="true"
                      />

                      {/* Project Description */}
                      <p className="mt-3.5 text-sm sm:text-[15px] font-light leading-relaxed tracking-normal text-(--color-text)/80 group-hover:text-(--color-text)/95 transition-colors duration-500">
                        {project.description}
                      </p>
                    </div>

                    {/* Crisp 1px Glass Metadata Tags */}
                    <div className="mt-6 pt-4 border-t border-(--color-decor)/15 flex flex-wrap items-center gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2.5 py-1 rounded-md border border-(--color-decor)/25 bg-(--color-decor)/5 text-xs font-light tracking-normal text-(--color-text)/85 group-hover:border-(--color-decor)/40 group-hover:text-(--color-text) transition-colors duration-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* BOTTOM ACTION FOOTER */}
                <div className="px-5 sm:px-6 lg:px-7 pb-5 sm:pb-6 lg:pb-7 pt-1">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.openProject}: ${project.title}`}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-md border border-(--color-decor)/35 bg-(--color-decor)/6 text-sm font-medium tracking-normal text-(--color-text) hover:border-(--color-decor)/80 hover:bg-(--color-decor)/[0.14] hover:text-white transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-decor)"
                    >
                      <span>{t.openProject}</span>
                      <ArrowUpRight
                        size={16}
                        className="text-(--color-decor)"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <div className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-md border border-(--color-decor)/20 bg-(--color-main)/50 text-xs font-light tracking-normal text-(--color-text)/55 select-none">
                      <span>{t.unavailableLink}</span>
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-(--color-decor)/45"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
