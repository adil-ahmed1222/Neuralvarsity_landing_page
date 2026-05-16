"use client";

import { Mail, MessageCircle } from "lucide-react";
import { FooterPlexusOrb } from "@/components/footer/FooterPlexusOrb";
import { SITE } from "@/lib/constants";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Why Us", href: "#why-us" },
  { label: "Register", href: "#register" },
];

const SOCIAL = [
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-black py-16">
      <FooterPlexusOrb />

      <div
        className="pointer-events-none absolute bottom-8 right-8 z-0 hidden lg:block"
        aria-hidden
      >
        <div className="relative h-20 w-20">
          <div className="absolute inset-0 rounded-full border border-white/[0.06] animate-spin-slow" />
          <div className="absolute inset-2 rounded-full border border-white/10 animate-spin [animation-duration:6s]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-white/15 animate-spin [animation-duration:8s]" />
                <span className="absolute inset-0.5 rounded-full border border-white/5 border-t-blue-400/50 animate-spin-slow" />
                <span className="font-display text-[10px] font-bold text-white/70">
                  N
                </span>
              </div>
            </div>
            <p className="font-display text-lg font-bold tracking-widest text-white">
              NEURAL<span className="text-blue-400">VARSITY</span>
            </p>
            <p className="mt-4 text-sm text-white/40">
              Building Future AI Engineers.
            </p>
          </div>

          <FooterNav />
          <FooterConnect />
          <FooterSocial />
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} NeuralVarsity.ai. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Crafted for the future of AI education.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterNav() {
  return (
    <div>
      <p className="mb-4 text-xs uppercase tracking-widest text-white/30">
        Navigation
      </p>
      <ul className="space-y-2">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-sm text-white/50 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterConnect() {
  return (
    <div>
      <p className="mb-4 text-xs uppercase tracking-widest text-white/30">
        Connect
      </p>
      <ul className="space-y-3">
        <li>
          <a
            href={`mailto:${SITE.email}`}
            className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
          >
            <Mail className="h-4 w-4" />
            {SITE.email}
          </a>
        </li>
        <li>
          <a
            href={`https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </li>
      </ul>
    </div>
  );
}

function FooterSocial() {
  return (
    <div>
      <p className="mb-4 text-xs uppercase tracking-widest text-white/30">
        Social
      </p>
      <ul className="space-y-2">
        {SOCIAL.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              className="text-sm text-white/50 transition-colors hover:text-white"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
