import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, FileText } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { cn } from "@/lib/utils";

const publicLinks = [
  { to: "/#features", label: "Features" },
  { to: "/#benefits", label: "Why it works" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur dark:border-line-dark dark:bg-surface-dark/90">
      <nav className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold text-ink dark:text-paper">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-paper">
            <FileText size={16} />
          </span>
          Resume Coach
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {!isAuthenticated &&
            publicLinks.map((link) => (
              <a
                key={link.to}
                href={link.to}
                className="text-sm font-medium text-ink-soft transition hover:text-ink dark:text-paper/70 dark:hover:text-paper"
              >
                {link.label}
              </a>
            ))}
          {isAuthenticated && (
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium text-ink-soft transition hover:text-ink dark:text-paper/70 dark:hover:text-paper",
                  isActive && "text-ink dark:text-paper"
                )
              }
            >
              Dashboard
            </NavLink>
          )}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="rounded-chip border border-line px-4 py-2 text-sm font-medium text-ink transition hover:border-ink dark:border-line-dark dark:text-paper"
            >
              Log out
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-chip px-4 py-2 text-sm font-medium text-ink-soft transition hover:text-ink dark:text-paper/70 dark:hover:text-paper"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="rounded-chip bg-brand px-4 py-2 text-sm font-medium text-paper transition hover:bg-brand-hover"
              >
                Get started
              </Link>
            </>
          )}
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center text-ink md:hidden dark:text-paper"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-line px-6 py-4 md:hidden dark:border-line-dark">
          <div className="flex flex-col gap-4">
            {!isAuthenticated &&
              publicLinks.map((link) => (
                <a key={link.to} href={link.to} className="text-sm font-medium text-ink dark:text-paper">
                  {link.label}
                </a>
              ))}
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-sm font-medium text-ink dark:text-paper">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="text-left text-sm font-medium text-ink dark:text-paper">
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-ink dark:text-paper">
                  Log in
                </Link>
                <Link to="/signup" className="text-sm font-medium text-brand">
                  Get started
                </Link>
              </>
            )}
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  );
}
