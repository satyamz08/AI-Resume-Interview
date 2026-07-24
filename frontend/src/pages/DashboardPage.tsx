import { Link } from "react-router-dom";
import { FileText, Gauge, MessagesSquare, Upload } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { EmptyState } from "@/components/common/EmptyState";
import { useAuth } from "@/hooks/useAuth";

const quickActions = [
  { to: "/resume/upload", label: "Upload a resume", icon: Upload },
  { to: "/cover-letter", label: "Write a cover letter", icon: FileText },
  { to: "/interview", label: "Prep for an interview", icon: MessagesSquare },
  { to: "/skills", label: "Check skill gaps", icon: Gauge },
];

export function DashboardPage() {
  const { user } = useAuth();

  return (
    <PageContainer
      title={`Welcome back${user?.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}`}
      description="Everything you've analyzed and generated, in one place."
    >
      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((action) => (
          <Link
            key={action.to}
            to={action.to}
            className="group flex flex-col gap-3 rounded-card border border-line bg-white p-5 shadow-card transition hover:shadow-card-hover dark:border-line-dark dark:bg-surface-dark-soft"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-light text-brand dark:bg-line-dark dark:text-paper">
              <action.icon size={18} strokeWidth={1.75} />
            </span>
            <span className="text-sm font-medium text-ink dark:text-paper">{action.label}</span>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <DashboardSection title="Recent resume analyses">
          <EmptyState
            icon={FileText}
            title="No analyses yet"
            description="Upload a resume to get your first line-by-line review."
            action={
              <Link
                to="/resume/upload"
                className="rounded-chip bg-brand px-4 py-2 text-sm font-medium text-paper transition hover:bg-brand-hover"
              >
                Upload resume
              </Link>
            }
          />
        </DashboardSection>

        <DashboardSection title="Latest ATS scores">
          <EmptyState
            icon={Gauge}
            title="No scores yet"
            description="Your ATS compatibility score will appear here after your first analysis."
          />
        </DashboardSection>

        <DashboardSection title="Previous chat sessions">
          <EmptyState
            icon={MessagesSquare}
            title="No conversations yet"
            description="Start a career chat to get personalized, ongoing advice."
            action={
              <Link
                to="/chat"
                className="rounded-chip border border-line px-4 py-2 text-sm font-medium text-ink transition hover:border-ink dark:border-line-dark dark:text-paper"
              >
                Start chatting
              </Link>
            }
          />
        </DashboardSection>
      </div>
    </PageContainer>
  );
}

function DashboardSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 font-display text-lg text-ink dark:text-paper">{title}</h2>
      {children}
    </div>
  );
}
