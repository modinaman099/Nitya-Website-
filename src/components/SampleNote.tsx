import { site } from "@/config/site";

/** Shown beside reviews while src/data/reviews.ts holds sample content (site.sampleReviews). */
export function SampleNote() {
  if (!site.sampleReviews) return null;
  return <p className="sample-note">Sample reviews for layout. Replace with real customer reviews before launch.</p>;
}
