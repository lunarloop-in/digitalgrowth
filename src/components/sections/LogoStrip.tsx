import { DISTRICT_PARTNERS } from "@/lib/agency-data";

function PartnerTrackGroup({ isDuplicate = false }: { isDuplicate?: boolean }) {
  return (
    <div
      aria-hidden={isDuplicate || undefined}
      className="flex shrink-0 items-center gap-7 pr-7 sm:gap-12 sm:pr-12"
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
      className="w-full overflow-hidden border-y border-neutral-900 bg-[#232220] py-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:py-10"
    >
      <p className="mb-5 px-4 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-400 sm:mb-6 sm:text-[11px] sm:tracking-[0.2em]">
        TRUSTED BY 50+ LOCAL BUSINESSES ACROSS 6+ DISTRICTS
      </p>

      <div className="mx-auto max-w-7xl [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee motion-reduce:animate-none flex w-max items-center hover:[animation-play-state:paused]">
          <PartnerTrackGroup />
          <PartnerTrackGroup isDuplicate />
        </div>
      </div>
    </section>
  );
}
