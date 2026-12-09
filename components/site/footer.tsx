import Link from "next/link";
import { Logo } from "./logo";
import { services, site } from "@/content/site";
import { InstagramIcon, MixcloudIcon, SoundcloudIcon, YoutubeIcon } from "@/components/ui/icons";

const socials = [
  { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: site.socials.youtube, label: "YouTube", Icon: YoutubeIcon },
  { href: site.socials.mixcloud, label: "Mixcloud", Icon: MixcloudIcon },
  { href: site.socials.soundcloud, label: "SoundCloud", Icon: SoundcloudIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] pb-28 pt-16 md:pb-12">
      <div className="container-site grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-400">{site.description}</p>
          <ul className="mt-6 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-white/10 text-ink-300 transition-colors hover:border-gold-400/50 hover:text-gold-400"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <FooterCol title="Boeken voor" className="md:col-span-3">
          {services.map((s) => (
            <li key={s.slug}><Link href={`/${s.slug}`}>{s.label}</Link></li>
          ))}
        </FooterCol>
        <FooterCol title="Info" className="md:col-span-2">
          <li><Link href="/#pakketten">Pakketten</Link></li>
          <li><Link href="/#muziek">Muziek</Link></li>
          <li><Link href="/#over">Over Rick</Link></li>
          <li><Link href="/#faq">Veelgestelde vragen</Link></li>
        </FooterCol>
        <FooterCol title="Contact" className="md:col-span-3">
          <li><Link href="/boeken">Beschikbaarheid checken</Link></li>
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li className="text-ink-400">{site.responseTime}</li>
        </FooterCol>
      </div>
      <div className="container-site mt-16 flex flex-col justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-ink-400 sm:flex-row">
        <p>© {new Date().getFullYear()} Rick Daluca. Alle rechten voorbehouden.</p>
        <p>Allround DJ & producer · Nederland</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="eyebrow mb-5 font-mono font-normal">{title}</h2>
      <ul className="grid gap-3 text-sm text-ink-300 [&_a]:transition-colors [&_a:hover]:text-gold-400">{children}</ul>
    </div>
  );
}
