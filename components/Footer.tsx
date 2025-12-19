import Link from "next/link";
import { contact } from "../data/content";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/5 bg-background/70">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-foreground/70 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Ananya Sharma. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href={contact.github} aria-label="GitHub profile">
            GitHub
          </Link>
          <Link href={contact.linkedin} aria-label="LinkedIn profile">
            LinkedIn
          </Link>
          <a href={`mailto:${contact.email}`} aria-label="Send email">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

