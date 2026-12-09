import { faqs, services, site } from "@/content/site";

export function orgSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#rick`,
        name: "Rick Daluca",
        alternateName: "DJ Sunry",
        jobTitle: "Allround DJ & producer",
        url: site.url,
        image: `${site.url}/images/team/rick-daluca-portret.png`,
        sameAs: Object.values(site.socials),
      },
      {
        "@type": "EntertainmentBusiness",
        "@id": `${site.url}/#business`,
        name: "Rick Daluca — Allround DJ",
        description: site.description,
        url: site.url,
        email: site.email,
        logo: `${site.url}/logo/logo-allround-dj.png`,
        image: `${site.url}/images/diensten/dj-setup-licht-geluid.png`,
        founder: { "@id": `${site.url}/#rick` },
        areaServed: { "@type": "Country", name: "Nederland" },
        makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `DJ ${s.label}`, url: `${site.url}/${s.slug}` } })),
      },
    ],
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
