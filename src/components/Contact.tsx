"use client";

import { Mail, MessageCircle } from "lucide-react";
import { copy, emailHref, whatsappHref, EMAIL, type Lang } from "@/content/site";

export default function Contact({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const wa = whatsappHref(lang);
  const btn = "inline-flex items-center justify-center gap-2.5 px-8 py-4 text-lg font-medium transition-colors";
  return (
    <section
      id="contact"
      className="pt-28 md:pt-36 pb-72 md:pb-[26rem] px-6 md:px-12 bg-surface text-fg glow-bottom [--glow-h:30rem] flex flex-col items-center justify-center text-center"
    >
      <h2 className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.02] mb-8">
        {t.contact.title[0]}
        <br />
        {t.contact.title[1]}
      </h2>
      <p data-gsap="fade" data-delay="0.2" className="max-w-xl text-fg-2 text-xl md:text-2xl mb-10">{t.contact.text}</p>

      <div data-gsap-group data-from="scale" data-stagger="0.12" data-delay="0.3" className="flex w-full max-w-md items-stretch justify-center gap-3 sm:w-auto sm:max-w-none">
        <a
          data-gsap-item
          href={wa ?? "#contact"}
          className={`${btn} flex-1 sm:flex-none bg-brand-neon text-black hover:bg-brand-hover`}
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          {t.contact.whatsapp}
        </a>
        <a
          data-gsap-item
          href={emailHref(lang)}
          className={`${btn} flex-1 sm:flex-none border border-line-2 text-fg hover:border-accent hover:text-accent`}
        >
          <Mail className="h-5 w-5" aria-hidden />
          {t.contact.email}
        </a>
      </div>
      <p data-gsap="fade" data-delay="0.6" className="mt-5 text-base text-fg-3 break-all">{EMAIL}</p>
    </section>
  );
}
