import type { Metadata } from "next";
import { RecruiterView } from "@/components/recruiter/RecruiterView";

export const metadata: Metadata = {
  title: "Recruiter Mode",
  description:
    "Fast-scanning developer portfolio for Satya — Education, 4 flagship projects, technical skills, and direct contact.",
};

export default function RecruiterPage() {
  return <RecruiterView />;
}
