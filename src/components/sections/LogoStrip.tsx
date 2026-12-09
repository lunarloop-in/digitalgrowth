import { DISTRICT_PARTNERS } from "@/lib/agency-data";

function PartnerTrackGroup({ isDuplicate = false }: { isDuplicate?: boolean }) {
  return (
    <div
      aria-hidden={isDuplicate || undefined}
      className="flex shrink-0 items-center gap-14 pr-14 sm:gap-16 sm:pr-16"
    >
      {DISTRICT_PARTNERS.map((partner) => (
        <span
          key={`${isDuplicate ? "dup" : "main"}-${partner.name}`}
          className={`whitespace-nowrap text-[#FAF8F5]/85 transition-colors duration-200 hover:text-white ${partner.wordmarkClassName}`}
        >
          {partner.name}
        </span>
      ))}
    </div>
  );
}

/**
 * Matte charcoal typographic wordmark ribbon marquee.
 */
export function LogoStrip() {
  return (
    <section
      aria-label="Trusted local business partners across districts"
      className="w-full overflow-hidden border-y border-neutral-900 bg-[#232220] py-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:py-10"
    >
      <p className="mb-6 px-4 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-400">
        TRUSTED BY 50+ LOCAL BUSINESSES ACROSS 6+ DISTRICTS
      </p>

      <div className="mx-auto max-w-7xl [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="animate-marquee motion-reduce:animate-none flex w-max items-center hover:[animation-play-state:paused]">
          <PartnerTrackGroup />
          <PartnerTrackGroup isDuplicate />
        </div>
      </div>
    </section>
  );
}
