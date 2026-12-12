import Link from "next/link";
import { PageHead } from "@/components/PageHead";

export default function NotFound() {
  return (
    <div className="container">
      <PageHead title="This page has burned out" line="The link may be old, or the product may have left the collection." />
      <div className="empty__actions">
        <Link href="/shop/" className="btn btn--primary">Shop the collection</Link>
        <Link href="/" className="textlink">Back to the homepage</Link>
      </div>
    </div>
  );
}
