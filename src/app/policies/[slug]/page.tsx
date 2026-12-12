import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPolicy, policies } from "@/data/policies";
import { PageHead } from "@/components/PageHead";
import { Text } from "@/components/Text";

export const dynamicParams = false;

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPolicy((await params).slug);
  return p ? { title: p.title } : {};
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const policy = getPolicy((await params).slug);
  if (!policy) notFound();

  return (
    <>
      <PageHead title={policy.title} />
      <div className="container faq">
        <nav className="faq__nav" aria-label="Policies">
          {policies.map((p) => (
            <Link key={p.slug} href={`/policies/${p.slug}/`} aria-current={p.slug === policy.slug ? "page" : undefined}>{p.title}</Link>
          ))}
        </nav>
        <div className="prose">
          {policy.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p><Text>{s.body}</Text></p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
