import Link from "next/link";
import { footer, site } from "@/lib/content";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/Icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="border-t border-line bg-mist">
      <div className="container-x pb-10 pt-20">
        <div className="grid min-w-0 grid-cols-1 gap-14 lg:grid-cols-[1.2fr_2fr] [&>*]:min-w-0">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 leading-relaxed text-ink-soft">{footer.mission}</p>
            <form className="mt-8" action="#" aria-label="Newsletter signup">
              <label htmlFor="newsletter" className="text-sm font-medium text-ink">
                Growth notes, once a month
              </label>
              <div className="mt-2.5 flex rounded-full border border-line bg-white p-1.5 shadow-soft focus-within:border-brand">
                <input
                  id="newsletter"
                  type="email"
                  required
                  placeholder="you@business.com"
                  className="min-w-0 flex-1 bg-transparent px-4 text-[15px] outline-none placeholder:text-ink-soft/60"
                />
                {/* TODO: connect to your email provider */}
                <button type="submit" className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand">
                  Subscribe
                </button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-10 md:grid-cols-4 [&>*]:min-w-0 [overflow-wrap:anywhere]">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <h3 className="eyebrow text-ink">{col.title}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-[15px] text-ink-soft transition-colors hover:text-brand">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 text-sm text-ink-soft md:flex-row md:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
            <span className="mx-2">·</span>
            <Link href={site.privacyPolicy} className="hover:text-ink">Privacy Policy</Link>
            <span className="mx-2">·</span>
            <Link href={site.deleteAccount} className="hover:text-ink">Account Deletion</Link>
            <span className="mx-2">·</span>
            <Link href="#terms" className="hover:text-ink">Terms</Link>
          </p>
          <div className="flex items-center gap-2">
            {footer.socials.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink-soft transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand"
              >
                <SocialIcon name={s.label} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
