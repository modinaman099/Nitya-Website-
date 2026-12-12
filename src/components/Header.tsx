"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/config/site";
import { products, hours, fromPrice } from "@/data/products";
import { formatMoney } from "@/lib/format";
import { searchProducts } from "@/lib/search";
import { useStore } from "@/lib/store";
import { Img } from "./Img";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from "./Icons";

const primary = [
  { href: "/shop/", label: "Shop" },
  { href: "/gifting/", label: "Gifting" },
  { href: "/scent-finder/", label: "Scent finder" },
];
const secondary = [
  { href: "/about/", label: "About" },
  { href: "/craftsmanship/", label: "Craft" },
  { href: "/care/", label: "Care" },
];

export function Header() {
  const pathname = usePathname();
  const { count, wishlist, ready, setCartOpen } = useStore();
  const menuRef = useRef<HTMLDialogElement>(null);
  const searchRef = useRef<HTMLDialogElement>(null);

  // Close overlays on navigation.
  useEffect(() => {
    menuRef.current?.close();
    searchRef.current?.close();
  }, [pathname]);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <>
      <p className="announce">
        Complimentary standard delivery on orders over {formatMoney(site.shipping.freeOver)}
      </p>
      <header className="masthead">
        <div className="masthead__inner container">
          <nav className="masthead__nav" aria-label="Primary">
            <button type="button" className="icon-btn masthead__menu" aria-label="Open menu" onClick={() => menuRef.current?.showModal()}>
              <MenuIcon />
            </button>
            {primary.map((l) => (
              <Link key={l.href} href={l.href} className="navlink" aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>

          <Link href="/" className="wordmark" aria-label={`${site.name}, home`}>
            {site.name}
          </Link>

          <div className="masthead__tools">
            {secondary.map((l) => (
              <Link key={l.href} href={l.href} className="navlink masthead__secondary" aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
            <button type="button" className="icon-btn" aria-label="Search" onClick={() => searchRef.current?.showModal()}>
              <SearchIcon />
            </button>
            <Link href="/wishlist/" className="icon-btn masthead__wish" aria-label={`Wishlist${ready && wishlist.length ? `, ${wishlist.length} saved` : ""}`}>
              <HeartIcon />
              {ready && wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
            </Link>
            <button type="button" className="icon-btn" aria-label={`Bag${ready && count ? `, ${count} items` : ""}`} onClick={() => setCartOpen(true)}>
              <BagIcon />
              {ready && count > 0 && <span className="badge">{count}</span>}
            </button>
          </div>
        </div>
      </header>

      <dialog ref={menuRef} className="sheet sheet--left" aria-label="Menu">
        <div className="sheet__head">
          <span className="wordmark wordmark--small">{site.name}</span>
          <button type="button" className="icon-btn" aria-label="Close menu" onClick={() => menuRef.current?.close()}>
            <CloseIcon />
          </button>
        </div>
        <nav className="sheet__body menu" aria-label="Mobile">
          <ul className="menu__primary">
            {[...primary, ...secondary].map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
          <ul className="menu__secondary">
            <li><Link href="/reviews/">Reviews</Link></li>
            <li><Link href="/faq/">Questions</Link></li>
            <li><Link href="/contact/">Contact</Link></li>
            <li><Link href="/wishlist/">Wishlist</Link></li>
          </ul>
        </nav>
      </dialog>

      <SearchDialog dialogRef={searchRef} />
    </>
  );
}

function SearchDialog({ dialogRef }: { dialogRef: React.RefObject<HTMLDialogElement | null> }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const results = useMemo(() => (q.trim() ? searchProducts(products, q).slice(0, 6) : []), [q]);

  return (
    <dialog ref={dialogRef} className="sheet sheet--top" aria-label="Search" onClose={() => setQ("")}>
      <div className="search container">
        <form
          className="search__form"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            dialogRef.current?.close();
            router.push(`/shop/?q=${encodeURIComponent(q.trim())}`);
          }}
        >
          <label htmlFor="site-search" className="visually-hidden">Search candles, scents and notes</label>
          <SearchIcon />
          <input
            id="site-search"
            type="search"
            name="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, note or mood"
            autoComplete="off"
            autoFocus
          />
          <button type="button" className="icon-btn" aria-label="Close search" onClick={() => dialogRef.current?.close()}>
            <CloseIcon />
          </button>
        </form>

        {!q.trim() && (
          <div className="search__hint">
            <p>Or browse by the hour you light it</p>
            <ul className="chips">
              {hours.map((h) => (
                <li key={h.id}><Link className="chip" href={`/shop/?hour=${h.id}`}>{h.label}</Link></li>
              ))}
            </ul>
          </div>
        )}

        {q.trim() && results.length === 0 && (
          <p className="search__empty">Nothing matches “{q.trim()}”. Try a note such as cedar, citrus or vanilla.</p>
        )}

        {results.length > 0 && (
          <>
            <ul className="search__results" aria-label="Results">
              {results.map((p) => (
                <li key={p.slug}>
                  <Link href={`/product/${p.slug}/`} className="search__result">
                    <Img src={p.images[0]} alt="" className="search__thumb" />
                    <span className="search__name">{p.name}</span>
                    <span className="search__price">{formatMoney(fromPrice(p))}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="textlink" href={`/shop/?q=${encodeURIComponent(q.trim())}`}>See every result in the shop</Link>
          </>
        )}
      </div>
    </dialog>
  );
}
