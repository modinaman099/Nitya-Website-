import type { Metadata } from "next";
import { credits } from "@/data/credits";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Photo credits", robots: { index: false } };

export default function CreditsPage() {
  return (
    <>
      <PageHead title="Photo credits" line="Stand-in photography from Unsplash, used under the Unsplash License until our own photographs replace it." />
      <div className="container prose" style={{ paddingBottom: "var(--space-4xl)" }}>
        <ul>
          {credits.map((c) => (
            <li key={c.file}><a href={c.source} rel="noopener">{c.file.replace("/images/", "")}</a></li>
          ))}
        </ul>
      </div>
    </>
  );
}
