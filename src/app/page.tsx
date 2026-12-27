import Link from "next/link";
import { PortfolioRoot } from "@/components/PortfolioRoot";
import { PROFILE } from "@/data/profile";

export default function HomePage() {
  return (
    <>
      <PortfolioRoot />
      <noscript>
        <div className="p-8 bg-paper text-ink max-w-2xl mx-auto space-y-4">
          <h1 className="text-3xl font-bold">{PROFILE.headline}</h1>
          <p>{PROFILE.intro[0]}</p>
          <Link href="/recruiter" className="underline font-bold">
            View Recruiter Mode (works without JavaScript)
          </Link>
        </div>
      </noscript>
    </>
  );
}
