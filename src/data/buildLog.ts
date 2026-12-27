export interface BuildLogEntry {
  id: string;
  date: string;
  project: string;
  projectSlug?: string;
  whatChanged: string;
  engineeringChallenge: string;
  evidenceLink?: string;
  isPlaceholder: boolean;
}

/**
 * Chronological Engineering Journal
 * Replace or append entries as real commits, demos, and verification runs are recorded.
 * No dates, commits, or achievements are fabricated here.
 */
export const BUILD_LOG_ENTRIES: BuildLogEntry[] = [
  {
    id: "entry-template-01",
    date: "YYYY-MM-DD (editable placeholder)",
    project: "DAYSLIP",
    projectSlug: "dayslip",
    whatChanged:
      "Add a concise summary of a real feature shipped, bug fixed, or sync behavior verified.",
    engineeringChallenge:
      "Document the technical tradeoff, offline conflict edge case, or desktop integration quirk encountered.",
    evidenceLink: "https://github.com/satyarongali07/dayslips",
    isPlaceholder: true,
  },
  {
    id: "entry-template-02",
    date: "YYYY-MM-DD (editable placeholder)",
    project: "TAPMENU 2.0",
    projectSlug: "tapmenu",
    whatChanged:
      "Record remediation milestones addressing role-escalation and paid-bill modification QA findings.",
    engineeringChallenge:
      "Capture exact authorization rules, database constraints, and regression tests added before re-audit.",
    isPlaceholder: true,
  },
  {
    id: "entry-template-03",
    date: "YYYY-MM-DD (editable placeholder)",
    project: "SCHOOLRIDE",
    projectSlug: "schoolride",
    whatChanged:
      "Log updates to parent/driver/attendant workflows, GIS routes, or offline SQLite handover sync.",
    engineeringChallenge:
      "Note connectivity drop simulations or location batching behavior tested locally.",
    isPlaceholder: true,
  },
  {
    id: "entry-template-04",
    date: "YYYY-MM-DD (editable placeholder)",
    project: "TRUELABEL",
    projectSlug: "truelabel",
    whatChanged:
      "Document barcode scanning improvements, ingredient decoding tweaks, or comparison updates.",
    engineeringChallenge:
      "Record tricky packaging formats or missing Open Food Facts fields encountered.",
    evidenceLink: "https://github.com/satyarongali07/truelable",
    isPlaceholder: true,
  },
];
