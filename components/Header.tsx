"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { contact } from "../data/content";

const navItems = [
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#involvement", label: "Involvement" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [active, setActive] = useState<string>("#skills");

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]"),
    );

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const offset = 120;
      let current = "#skills";

      for (const section of sections) {
        const top = section.offsetTop - offset;
        const bottom = top + section.offsetHeight;
        if (scrollY >= top && scrollY < bottom) {
          current = `#${section.id}`;
          break;
        }
      }

      setActive((prev) => (prev === current ? prev : current));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const baseNavLink =
    "relative pb-1 text-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-accent-300 after:transition-transform after:duration-200";

  return (
    <header className="sticky top-0 z-30 w-full border-b border-white/5 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="#top"
          className="text-base font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label="Go to top"
        >
          AS
        </Link>
        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-6 text-sm text-foreground/80">
            {navItems.map((item) => {
              const isActive = active === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setActive(item.href)}
                    className={`${baseNavLink} ${
                      isActive
                        ? "text-foreground after:scale-x-100"
                        : "text-foreground/70"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="rounded-full border border-accent-400 px-3 py-1 text-foreground hover:bg-accent-500 hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Hire me
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

