import React from "react";
import { PiShieldCheck } from "react-icons/pi";
import { LineButton, Section } from "@/components/ui";
import { dictionaries, type Locale } from "@/constants/i18n";
import { LINE_ID } from "@/constants/site";

/** Risk reversal and the final CTA, identical to the hero's (A2 steps 11–12). */
export default function Contact({
  locale,
  qrSvg,
}: {
  locale: Locale;
  qrSvg: string;
}) {
  const { contact: t, cta } = dictionaries[locale];
  const email = process.env.NEXT_PUBLIC_EMAIL;

  return (
    <Section id="contact" labelledBy="contact-title">
      {/* A 1 px frame whose light runs around the edge (inner radius 24 − 1) */}
      <div className="relative isolate overflow-hidden rounded-3xl p-px">
        <div aria-hidden className="absolute inset-0 -z-10 bg-hairline" />
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2"
        >
          <div className="beam h-full w-full bg-[conic-gradient(transparent_0deg,transparent_270deg,#8B6CFF_330deg,#06C755_352deg,transparent_360deg)]" />
        </div>

        <div className="relative isolate overflow-hidden rounded-[23px] bg-surface p-6 md:p-12">
          <div
            aria-hidden
            className="orb pointer-events-none -right-24 -top-24 -z-10 h-96 w-96 bg-[radial-gradient(closest-side,rgba(139,108,255,0.25),transparent)] [--orb-name:drift-3] [--orb-time:18s]"
          />
          <div className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
            <div>
              <p className="caption-3 inline-flex items-center gap-2 text-line-brand">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-line-brand opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-line-brand" />
                </span>
                {t.status}
              </p>
              <h2
                id="contact-title"
                className="heading-4 mt-4 max-w-text text-ink md:heading-3"
              >
                {t.heading.map((line, index) => (
                  <span key={line} className="block">
                    {index > 0 && " "}
                    {line}
                  </span>
                ))}
              </h2>
              <p className="body-3 mt-4 max-w-text text-ink-secondary">
                {t.description}
              </p>

              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {t.assurances.map((item) => (
                  <li
                    key={item.title}
                    className="flex gap-3 sm:flex-col sm:gap-2"
                  >
                    <PiShieldCheck
                      className="h-6 w-6 shrink-0 text-accent"
                      aria-hidden
                    />
                    <div>
                      <h3 className="title-3 text-ink">{item.title}</h3>
                      <p className="body-6 mt-1 text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <LineButton shine>{cta.primary}</LineButton>
                <p className="caption-2 text-ink-secondary">
                  {t.lineIdLabel}:{" "}
                  <span className="body-4 text-ink">{LINE_ID}</span>
                </p>
              </div>
              {email && (
                <p className="caption-2 mt-4 text-ink-tertiary">
                  {t.emailLabel}{" "}
                  <a
                    href={`mailto:${email}`}
                    className="text-ink-secondary underline underline-offset-4 transition hover:text-ink"
                  >
                    {email}
                  </a>
                </p>
              )}
            </div>

            {/* Desktop visitors scan with their phone instead of typing the ID */}
            <figure className="hidden flex-col items-center gap-3 md:flex">
              <div
                className="h-40 w-40 rounded-2xl bg-white p-3"
                dangerouslySetInnerHTML={{ __html: qrSvg }}
              />
              <figcaption className="caption-2 text-ink-secondary">
                {t.qrCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </Section>
  );
}
