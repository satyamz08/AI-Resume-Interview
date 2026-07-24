import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-line dark:border-line-dark">
      <div className="container-page grid gap-10 py-12 md:grid-cols-4">
        <div>
          <p className="font-display text-lg font-semibold text-ink dark:text-paper">Resume Coach</p>
          <p className="mt-2 max-w-xs text-sm text-ink-soft dark:text-paper/70">
            AI-assisted resume review, ATS scoring, and interview prep — built to get you to the next round.
          </p>
        </div>

        <FooterColumn
          title="Product"
          links={[
            { label: "Resume analysis", to: "/resume/upload" },
            { label: "Cover letters", to: "/cover-letter" },
            { label: "Interview prep", to: "/interview" },
            { label: "Skill gap analysis", to: "/skills" },
          ]}
        />
        <FooterColumn
          title="Account"
          links={[
            { label: "Dashboard", to: "/dashboard" },
            { label: "Log in", to: "/login" },
            { label: "Create account", to: "/signup" },
          ]}
        />
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Built for</p>
          <p className="mt-2 text-sm text-ink-soft dark:text-paper/70">
            Vibe Coding: Building &amp; Deploying an AI Web Application on AWS
          </p>
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-ink-faint dark:border-line-dark">
        © {new Date().getFullYear()} AI Resume &amp; Interview Coach. Academic project — not affiliated with any employer or ATS vendor.
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">{title}</p>
      <ul className="mt-2 space-y-2">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="text-sm text-ink-soft transition hover:text-ink dark:text-paper/70 dark:hover:text-paper">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
