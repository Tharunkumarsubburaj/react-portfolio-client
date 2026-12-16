import reacticon from "/Skils/react.svg";
import html from "/Skils/html-5.svg";
import css from "/Skils/css-3.svg";
import js from "/Skils/js-official.svg";
import nextjs from "/Skils/nextjs.svg";
import mongodb from "/Skils/mongodb.svg";
import mysql from "/Skils/mysql.svg";
import expressjs from "/Skils/expressjs.svg";
import nestjs from "/Skils/nestjs.svg";
import reactredux from "/Skils/Redux.svg"
import nodejs from "/Skils/Node.js.svg";
import prisma from "/Skils/prisma.svg";
import vscode from "/Skils/VSCode.svg";
import github from "/Skils/GitHub.svg";
import git from "/Skils/Git.svg";
import type { Category, StackItem } from "../../types/Skill";
import { useMemo, useState } from "react";

const stackItems: StackItem[] = [
  {
    name: "React",
    description: "JavaScript library for building user interfaces with components.",
    icon: reacticon,
    category: "frontend",
  },
  {
    name: "HTML5",
    description: "Markup language used to structure content on the web.",
    icon: html,
    category: "frontend",
  },
  {
    name: "CSS3",
    description: "Stylesheet language used to style and layout web pages.",
    icon: css,
    category: "frontend",
  },
  {
    name: "JavaScript",
    description: "Programming language of the web for dynamic and interactive pages.",
    icon: js,
    category: "frontend",
  },
  {
    name: "Next.js",
    description: "React framework for server-side rendering and static site generation.",
    icon: nextjs,
    category: "frontend",
  },
  {
    name: "React Redux",
    description: "React framework for server-side rendering and static site generation.",
    icon: reactredux,
    category: "frontend",
  },
  {
    name: "MongoDB",
    description: "NoSQL database for flexible and scalable data storage.",
    icon: mongodb,
    category: "database",
  },
  {
    name: "MySQL",
    description:
      "Relational database management system for structured data storage.",
    icon: mysql,
    category: "database",
  },
  {
    name: "Express.js",
    description:
      "Web application framework for Node.js, designed for building APIs and web applications.",
    icon: expressjs,
    category: "backend",
  },
  {
    name: "NestJS",
    description:
      "Progressive Node.js framework for building efficient and scalable server-side applications.",
    icon: nestjs,
    category: "backend",
  },
  {
    name: "Node.js",
    description:
      "JavaScript runtime built on Chrome's V8 engine for building scalable server-side applications.",
    icon: nodejs,
    category: "backend",
  },
  {
    name: "Prisma",
    description:
      "JavaScript runtime built on Chrome's V8 engine for building scalable server-side applications.",
    icon: prisma,
    category: "backend",
  },
  {
    name: "Visual Studio Code",
    description:
      "Cross-platform source-code editor developed by Microsoft for Windows, macOS, and Linux.",
    icon: vscode,
    category: "tools",
  },
  {
    name: "GitHub",
    description:
      "Cloud-based platform for hosting, reviewing, and collaborating on Git repositories.",
    icon: github,
    category: "tools",
  },
  {
    name: "Git",
    description:
      "Distributed version control system for tracking changes in source code during development.",
    icon: git,
    category: "tools",
  },
];

export default function FavouriteStack() {
  const [activeFilter, setActiveFilter] = useState<"all" | Category>("all");
  const [showAll, setShowAll] = useState(false);

  const filters: { label: string; value: "all" | Category }[] = useMemo(
    () => [
      { label: "All", value: "all" },
      { label: "Frontend", value: "frontend" },
      { label: "Backend", value: "backend" },
      { label: "Database", value: "database" },
      { label: "Tools", value: "tools" },
    ],
    []
  );

  const filteredItems = useMemo(
    () =>
      activeFilter === "all"
        ? stackItems
        : stackItems.filter((item) => item.category === activeFilter),
    [activeFilter]
  );

  const MAX_VISIBLE = 6; // 2 rows (lg: 4 cols)
  const visibleItems = showAll
    ? filteredItems
    : filteredItems.slice(0, MAX_VISIBLE);

  const canShowToggle = filteredItems.length > MAX_VISIBLE;

  return (
    <section
      id="skills"
      className="bg-darkGray/95 text-white flex justify-center px-[3%] py-[8%] sm:py-16"
    >
      <div className="w-full">
        {/* Heading + Filters */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 sm:gap-4">
          <div>
            <h2 className=" text-sm tracking-[0.3em] text-brownOrange/80">
              SKILL STACK
            </h2>
            <div className="mt-2 h-[3px] w-32 sm:w-34 bg-brownOrange/80 rounded-full" />
          </div>

          <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => {
                  setActiveFilter(f.value);
                  setShowAll(false); // reset to 2 rows when filter changes
                }}
                className={`rounded-full px-4 py-1.5 border text-xs sm:text-sm font-medium uppercase tracking-[0.18em] ${
                  activeFilter === f.value
                    ? "bg-brownOrange text-white/80 border-brownOrange"
                    : "border-white/30 text-white/70 hover:bg-white/10 hover:text-white"
                } transition`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-10 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map(({ name, description, icon, highlighted }) => (
            <article
              key={name}
              className="relative group rounded-2xl bg-[#111216] border border-transparent 
                         hover:border-brownOrange/80 hover:shadow-[0_0_15px_#FF6B35]
                         transition-all duration-1000 ease-in-out flex"
            >
              {highlighted && (
                <div className="pointer-events-none absolute inset-x-4 bottom-0 h-10 rounded-b-2xl bg-linear-to-t from-brownOrange to-transparent blur-md" />
              )}

              <div className="relative w-full flex flex-col items-center text-center px-6 py-8 space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                  <img src={icon} alt={name} className="size-12" />
                </div>

                <h3 className="text-sm font-semibold tracking-wide">{name}</h3>

                <p className="text-[11px] leading-relaxed text-gray-300">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* View more / less */}
        {canShowToggle && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="rounded-full border border-brownOrange/70 px-6 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brownOrange hover:bg-brownOrange hover:text-white/80 transition-all duration-1000 ease-in-out"
            >
              {showAll ? "View Less" : "View More"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}


