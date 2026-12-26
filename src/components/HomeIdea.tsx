import Link from "next/link";
import type { ReactNode } from "react";

/** One idea beside one working picture. Anything longer belongs on another page. */
export function HomeIdea({ title, text, links, children, first = false, id }: { title: string; text: ReactNode; links: [href: string, label: string][]; children: ReactNode; first?: boolean; id?: string }) {
  const H = first ? "h1" : "h2";
  return <section className="home-idea" data-first={first || undefined} id={id}>
    <div className="home-idea-words"><H>{title}</H><p>{text}</p><div className="home-idea-links">{links.map(([href, label], i) => <Link key={href} href={href} className={first ? (i ? "home-button-quiet" : "home-button") : "home-more"}>{label}</Link>)}</div></div>
    <div className="home-idea-picture">{children}</div>
  </section>;
}
