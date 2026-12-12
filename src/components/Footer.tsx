import Link from "next/link";
import { site } from "@/config/site";
import { Newsletter } from "./Newsletter";
import { Text } from "./Text";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/shop/?category=candles", label: "Candles" },
      { href: "/shop/?category=travel", label: "Travel candles" },
      { href: "/shop/?category=diffusers", label: "Reed diffusers" },
      { href: "/gifting/", label: "Gift sets" },
    ],
  },
  {
    title: "The house",
    links: [
      { href: "/about/", label: "About" },
      { href: "/craftsmanship/", label: "Craftsmanship" },
      { href: "/reviews/", label: "Reviews" },
      { href: "/care/", label: "Candle care" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/faq/", label: "Questions" },
      { href: "/contact/", label: "Contact" },
      { href: "/policies/shipping/", label: "Shipping" },
      { href: "/policies/returns/", label: "Returns" },
    ],
  },
];

export function Footer() {
  const socials = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__signup">
          <Newsletter />
        </div>
        {columns.map((c) => (
          <nav key={c.title} className="footer__col" aria-label={c.title}>
            <h2 className="footer__head">{c.title}</h2>
            <ul>
              {c.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
            </ul>
          </nav>
        ))}
        <div className="footer__col">
          <h2 className="footer__head">Write to us</h2>
          <ul>
            <li><Text>{site.contact.email}</Text></li>
            <li><Text>{site.contact.phone}</Text></li>
            {socials.map(([name, url]) => (
              <li key={name}><a href={url} rel="noopener" target="_blank" className="footer__social">{name}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container footer__base">
        <p className="wordmark footer__mark" aria-hidden="true">{site.name}</p>
        <div className="footer__legal">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <ul>
            <li><Link href="/policies/privacy/">Privacy</Link></li>
            <li><Link href="/policies/terms/">Terms</Link></li>
            <li><Link href="/credits/">Photo credits</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
