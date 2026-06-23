"use client";

import { useEffect, useState } from "react";

export type NavSectionId =
  | "dashboard"
  | "simulation"
  | "repayment"
  | "analytics"
  | "data-sources";

type NavItem = {
  id: NavSectionId;
  label: string;
};

export const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "simulation", label: "Simulation" },
  { id: "repayment", label: "Repayment" },
  { id: "analytics", label: "Analytics" },
  { id: "data-sources", label: "Data Sources" },
];

type NavProps = {
  activeSection: NavSectionId;
  onNavigate: (sectionId: NavSectionId) => void;
};

function NavButton({
  label,
  isActive,
  onClick,
  className = "",
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`transition-colors ${className} ${
        isActive
          ? "border-zinc-700/80 bg-zinc-800/80 text-white"
          : "border-transparent text-zinc-400 hover:bg-zinc-900/80 hover:text-zinc-200"
      }`}
    >
      {label}
    </button>
  );
}

export function DashboardSidebar({ activeSection, onNavigate }: NavProps) {
  return (
    <aside className="hidden w-56 shrink-0 border-r border-zinc-800/80 bg-zinc-950/50 lg:block">
      <div className="sticky top-0 flex h-screen flex-col px-4 py-8">
        <div className="mb-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            Navigation
          </p>
          <p className="mt-2 text-sm font-semibold text-white">
            Credit Analytics
          </p>
        </div>

        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <NavButton
              key={item.id}
              label={item.label}
              isActive={activeSection === item.id}
              onClick={() => onNavigate(item.id)}
              className="rounded-lg border px-3 py-2 text-left text-sm font-medium"
            />
          ))}
        </nav>

        <div className="mt-auto rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-xs text-zinc-500">
          Educational simulation only
        </div>
      </div>
    </aside>
  );
}

export function DashboardMobileNav({ activeSection, onNavigate }: NavProps) {
  return (
    <div className="sticky top-0 z-20 border-b border-zinc-800/80 bg-zinc-950/90 px-4 py-3 backdrop-blur-md lg:hidden">
      <div className="flex gap-2 overflow-x-auto">
        {NAV_ITEMS.map((item) => (
          <NavButton
            key={item.id}
            label={item.label}
            isActive={activeSection === item.id}
            onClick={() => onNavigate(item.id)}
            className="shrink-0 rounded-full border border-zinc-800 px-3 py-1.5 text-xs font-medium"
          />
        ))}
      </div>
    </div>
  );
}

export function useSectionNavigation() {
  const [activeSection, setActiveSection] =
    useState<NavSectionId>("dashboard");

  const scrollToSection = (sectionId: NavSectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setActiveSection(sectionId);
  };

  useEffect(() => {
    const sectionElements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((element): element is HTMLElement => element !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as NavSectionId);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sectionElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return { activeSection, scrollToSection };
}
