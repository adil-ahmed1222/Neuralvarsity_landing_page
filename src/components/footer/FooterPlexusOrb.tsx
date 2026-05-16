"use client";

import dynamic from "next/dynamic";
import Image from "next/image";

const FooterPlexusOrbCanvas = dynamic(
  () =>
    import("./FooterPlexusOrbCanvas").then((m) => m.FooterPlexusOrbCanvas),
  { ssr: false }
);

export function FooterPlexusOrb() {
  return (
    <div
      className="pointer-events-none absolute -left-[min(22vw,180px)] top-1/2 z-0 hidden -translate-y-1/2 sm:block"
      aria-hidden
    >
      <div className="relative h-[min(68vh,480px)] w-[min(68vh,480px)]">
        <div className="absolute inset-0 rounded-full border border-white/[0.08] animate-spin-slower" />
        <div className="absolute inset-[10%] rounded-full border border-dashed border-violet-300/[0.08] animate-spin-reverse" />
        <div className="absolute inset-[14%] overflow-hidden rounded-full">
          <div className="relative h-full w-full">
            <Image
              src="/images/footer-plexus-orb.png"
              alt=""
              fill
              className="object-cover opacity-35 mix-blend-screen"
              sizes="480px"
              priority={false}
            />
            <div className="absolute inset-0">
              <FooterPlexusOrbCanvas />
            </div>
          </div>
        </div>
        <div className="absolute inset-[32%] rounded-full border border-white/[0.04] animate-spin-slow" />
        <div className="footer-orb-glow absolute inset-[18%] rounded-full" />
        <div className="footer-orb-grain absolute inset-[12%] rounded-full opacity-40 mix-blend-overlay" />
      </div>
    </div>
  );
}
