import { ArrowRight, Building2, Camera, Download, IdCard, LayoutGrid, Share2, Store, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import { MotionRoot, SiteNav, WhatsAppFab } from "./client";
import Demo from "./Demo";
import DemoModal from "./DemoModal";
import { AUDIENCE, DEMO, FAQ, FEATURES, FINAL, HERO, NAV, ORBIX, PAIN } from "./content";
import { ORBIX_URL } from "./config";
import { BODY, CARD, DemoButton, Eyebrow, Glow, H2, SECTION, SiteFooter, WRAP } from "./ui";

const ICONS = { Building2, Camera, Download, IdCard, LayoutGrid, Share2, Store, Users };

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <MotionRoot>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />
      <SiteNav links={NAV.links} />
      <main>
        <section className="relative overflow-hidden bg-bg px-5 md:px-8 pt-36 md:pt-48 pb-20 md:pb-28">
          <Glow className="top-[40%] h-[620px] w-[min(1100px,120vw)]" />
          <Reveal className={`${WRAP} relative mx-auto max-w-[920px] text-center`}>
            <Eyebrow>{HERO.eyebrow}</Eyebrow>
            <h1 className="text-[clamp(38px,6.2vw,76px)] font-semibold leading-[1.03] tracking-[-0.035em] text-balance">{HERO.title}</h1>
            <p className={`${BODY} mx-auto mt-6 max-w-[700px] text-muted`}>{HERO.subtitle}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <DemoButton>{HERO.primary}</DemoButton>
              <DemoButton href="#demo" ghost>{HERO.secondary}</DemoButton>
            </div>
          </Reveal>
        </section>

        <section className={`${SECTION} bg-bg-alt`}>
          <div className={WRAP}>
            <Reveal className="max-w-[760px]">
              <Eyebrow>{PAIN.eyebrow}</Eyebrow>
              <h2 className={H2}>{PAIN.title}</h2>
            </Reveal>
            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PAIN.items.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.06} className={`${CARD} p-6`}>
                  <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.5] text-muted">{p.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="demo" className={`${SECTION} bg-bg scroll-mt-16`}>
          <div className={WRAP}>
            <Reveal className="mx-auto max-w-[760px] text-center">
              <Eyebrow>{DEMO.eyebrow}</Eyebrow>
              <h2 className={H2}>{DEMO.title}</h2>
              <p className={`${BODY} mt-5 text-muted`}>{DEMO.body}</p>
            </Reveal>
            <Reveal className="mt-12"><Demo /><p className="mt-3 text-center text-[13px] text-muted">{DEMO.note}</p></Reveal>
          </div>
        </section>

        <section id="funciones" className={`${SECTION} bg-bg-alt scroll-mt-16`}>
          <div className={WRAP}>
            <Reveal className="max-w-[760px]">
              <Eyebrow>{FEATURES.eyebrow}</Eyebrow>
              <h2 className={H2}>{FEATURES.title}</h2>
            </Reveal>
            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.items.map((f, i) => {
                const Icon = ICONS[f.icon];
                return (
                  <Reveal as="li" key={f.title} delay={(i % 4) * 0.06} className={`${CARD} p-6`}>
                    <span className="grid size-11 place-items-center rounded-[12px] bg-[#F97316]/12 text-[#F97316]"><Icon size={21} aria-hidden="true" /></span>
                    <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.02em]">{f.title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.5] text-muted">{f.body}</p>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="para-quien" className={`${SECTION} bg-bg scroll-mt-16`}>
          <div className={WRAP}>
            <Reveal className="max-w-[760px]">
              <Eyebrow>{AUDIENCE.eyebrow}</Eyebrow>
              <h2 className={H2}>{AUDIENCE.title}</h2>
            </Reveal>
            <ul className="mt-14 grid gap-4 md:grid-cols-3">
              {AUDIENCE.items.map((a, i) => (
                <Reveal as="li" key={a.title} delay={i * 0.08} className={`${CARD} p-7`}>
                  <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{a.title}</h3>
                  <p className="mt-3 text-[16px] leading-[1.5] text-muted">{a.body}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className={`${CARD} mt-6 flex flex-col gap-6 p-7 md:flex-row md:items-center md:justify-between md:p-10`}>
              <div className="max-w-[640px]">
                <Eyebrow>{ORBIX.eyebrow}</Eyebrow>
                <h3 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.02em]">{ORBIX.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.5] text-muted">{ORBIX.body}</p>
              </div>
              <a href={ORBIX_URL} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center gap-2 text-[16px] font-medium text-accent-text">
                {ORBIX.cta} <ArrowRight size={17} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </section>

        <section id="faq" className={`${SECTION} bg-bg-alt scroll-mt-16`}>
          <div className={`${WRAP} max-w-[820px]`}>
            <Reveal>
              <Eyebrow>{FAQ.eyebrow}</Eyebrow>
              <h2 className={H2}>{FAQ.title}</h2>
            </Reveal>
            <div className="mt-12 divide-y divide-line border-y border-line">
              {FAQ.items.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-medium">
                    {f.q}
                    <span className="text-muted transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-[16px] leading-[1.55] text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={`${SECTION} relative overflow-hidden bg-bg text-center`}>
          <Glow className="top-1/2 h-[520px] w-[min(900px,120vw)] -translate-y-1/2" />
          <Reveal className={`${WRAP} relative max-w-[760px]`}>
            <h2 className={H2}>{FINAL.title}</h2>
            <p className={`${BODY} mx-auto mt-5 max-w-[560px] text-muted`}>{FINAL.body}</p>
            <DemoButton className="mt-9">{HERO.primary}</DemoButton>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFab />
      <DemoModal />
    </MotionRoot>
  );
}
