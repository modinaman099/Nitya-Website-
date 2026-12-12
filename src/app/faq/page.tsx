import type { Metadata } from "next";
import Link from "next/link";
import { faqGroups } from "@/data/faqs";
import { PageHead } from "@/components/PageHead";
import { Text } from "@/components/Text";

export const metadata: Metadata = { title: "Questions", description: "Candle care, delivery, returns and gifting, answered." };

export default function FaqPage() {
  return (
    <>
      <PageHead title="Questions, answered" line="Can't find yours? Write to us and we'll answer it." />
      <div className="container faq">
        <nav className="faq__nav" aria-label="Topics">
          {faqGroups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.title}</a>)}
          <Link href="/contact/" className="textlink">Contact us</Link>
        </nav>
        <div>
          {faqGroups.map((g) => (
            <section key={g.id} id={g.id} className="faq__group" aria-labelledby={`${g.id}-h`}>
              <h2 id={`${g.id}-h`}>{g.title}</h2>
              <div className="accordion">
                {g.items.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p><Text>{f.a}</Text></p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
