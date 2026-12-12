import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { PageHead } from "@/components/PageHead";
import { Text } from "@/components/Text";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact", description: "Questions about an order, a scent or a gift. Write to us." };

export default function ContactPage() {
  return (
    <>
      <PageHead title="Write to the studio" line="Orders, scents, gifts or wholesale." />
      <div className="container contact">
        <dl className="pdp__spec">
          <div><dt>Email</dt><dd><Text>{site.contact.email}</Text></dd></div>
          <div><dt>Telephone</dt><dd><Text>{site.contact.phone}</Text></dd></div>
          <div><dt>Studio</dt><dd><Text>{site.contact.address}</Text></dd></div>
          <div><dt>Hours</dt><dd><Text>{site.contact.hours}</Text></dd></div>
          <div><dt>Quick answers</dt><dd><Link href="/faq/" className="textlink">Questions</Link></dd></div>
        </dl>
        <ContactForm />
      </div>
    </>
  );
}
