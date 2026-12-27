import type { ProjectStatus } from "@/data/projects";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  LIVE: "bg-botanical text-paper border-ink",
  "LOCAL PROTOTYPE": "bg-cream text-ink border-ink",
  "IN DEVELOPMENT": "bg-cobalt text-paper border-ink",
  "PRIVATE REPOSITORY": "bg-ink text-paper border-ink",
  EXPERIMENTAL: "bg-coral text-paper border-ink",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono font-bold tracking-wider uppercase border ${STATUS_STYLES[status]}`}
    >
      {status === "LIVE" && (
        <span className="w-1.5 h-1.5 rounded-full bg-paper" aria-hidden="true" />
      )}
      {status}
    </span>
  );
}
