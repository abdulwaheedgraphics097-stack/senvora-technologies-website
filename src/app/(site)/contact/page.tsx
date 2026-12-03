import type { Metadata } from "next";
import { Container } from "@/components/site/container";
import { FadeIn } from "@/components/site/fade-in";
import { getSiteSettings } from "@/lib/site";
import { Mail, Phone, MapPin } from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with SENVORA Technologies to discuss your project, cybersecurity needs, or software requirements.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-cyan">Get In Touch</p>
            <h1 className="mt-2 text-4xl font-semibold text-brand-navy sm:text-5xl">Let&apos;s Talk About Your Project</h1>
            <p className="mt-5 text-lg text-slate-600">
              Have an idea or a challenge? Reach out and we&apos;ll explore how we can help with secure, effective solutions.
            </p>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <FadeIn className="lg:col-span-2">
            <div className="h-full rounded-2xl bg-brand-navy p-8 text-white">
              <h2 className="text-2xl font-semibold">Contact Information</h2>
              <p className="mt-2 text-slate-300">We&apos;d love to hear from you. Send us a message or reach us directly.</p>
              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-brand-cyan"><Mail className="h-5 w-5" /></div>
                  <div>
                    <p className="text-sm text-slate-400">Email</p>
                    <a href={`mailto:${settings.email}`} className="font-medium hover:text-brand-cyan">{settings.email}</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-brand-cyan"><Phone className="h-5 w-5" /></div>
                  <div>
                    <p className="text-sm text-slate-400">Phone</p>
                    <a href={`tel:${settings.phone}`} className="font-medium hover:text-brand-cyan">{settings.phone}</a>
                  </div>
                </li>
                {settings.address && (
                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-brand-cyan"><MapPin className="h-5 w-5" /></div>
                    <div>
                      <p className="text-sm text-slate-400">Address</p>
                      <p className="font-medium">{settings.address}</p>
                    </div>
                  </li>
                )}
              </ul>
              <div className="mt-10 rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-medium text-brand-cyan">SENVORA Technologies</p>
                <p className="mt-1 text-sm text-slate-300">{settings.tagline}</p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.05} className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-brand-navy">Send Us a Message</h2>
              <p className="mt-1 text-sm text-slate-600">Fill out the form below and we&apos;ll get back to you as soon as possible.</p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </div>
  );
}
