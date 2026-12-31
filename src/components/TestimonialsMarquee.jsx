import { useState } from "react";
import { Pause, Play } from "lucide-react";
const EXTRA_REVIEWS = [
  {
    id: "extra-review-1",
    client_name: "Claire & Arjun Mehta",
    client_role: "Homeowners",
    location: "Downtown Dubai",
    project_type: "3 BHK Signature Package",
    feedback: "From selecting our kitchen stone to the final linen drapes, every milestone ran seamlessly. The finished apartment feels like a serene private gallery.",
    display_order: 101,
    published: true
  },
  {
    id: "extra-review-2",
    client_name: "Beatrice Romano",
    client_role: "Art Director",
    location: "Brera, Milan",
    project_type: "Kitchen & Living Redesign",
    feedback: "Their mastery of travertine, pale oak, and concealed lighting completely transformed our flat. Every guest pauses to admire the calm proportions.",
    display_order: 102,
    published: true
  },
  {
    id: "extra-review-3",
    client_name: "Rohan Kulkarni",
    client_role: "Founder",
    location: "Orchard, Singapore",
    project_type: "2 BHK Turnkey Residence",
    feedback: "Clear weekly updates, honest material curation, and zero wasted square footage. The entire experience felt refined and effortless.",
    display_order: 103,
    published: true
  }
];
function TestimonialsMarquee({ testimonials }) {
  const [paused, setPaused] = useState(false);
  const combined = [...testimonials];
  for (const extra of EXTRA_REVIEWS) {
    if (combined.length >= 6) break;
    if (!combined.some((t) => t.client_name === extra.client_name)) {
      combined.push(extra);
    }
  }
  const track = [...combined, ...combined];
  if (combined.length === 0) return null;
  return <section
    id="client-reviews"
    className="relative overflow-hidden border-y border-[#E3E0D8] bg-[#F8F7F4] bg-classic-grid py-14 md:py-16"
  >
      <div className="mx-auto mb-8 flex max-w-[1440px] flex-wrap items-end justify-between gap-4 border-b border-[#E3E0D8] px-5 pb-4 md:px-10 lg:px-14">
        <div>
          <p className="text-[11px] tracking-[0.18em] text-[#947851]">Client Voices</p>
          <h2 className="mt-1 font-display text-3xl font-normal text-[#202020] md:text-4xl">
            Reviews &amp; Impressions
          </h2>
        </div>

        <button
    type="button"
    onClick={() => setPaused((p) => !p)}
    className="inline-flex items-center gap-1.5 border border-[#D8D4CC] bg-white px-3.5 py-2 text-[11px] font-medium tracking-[0.08em] text-[#202020] transition-colors hover:border-[#B89B72] hover:text-[#947851]"
  >
          {paused ? <>
              <Play className="h-3 w-3" /> Resume Queue
            </> : <>
              <Pause className="h-3 w-3" /> Pause Queue
            </>}
        </button>
      </div>

      {
    /* Auto-moving infinite queue track */
  }
      <div className="relative w-full overflow-hidden">
        {
    /* Soft left & right fade edges */
  }
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#F8F7F4] to-transparent sm:w-12 md:w-24"
  />
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#F8F7F4] to-transparent sm:w-12 md:w-24"
  />

        <div
    className="animate-review-marquee gap-3 px-2 py-2 sm:gap-4"
    style={{ animationPlayState: paused ? "paused" : void 0 }}
  >
          {track.map((item, idx) => <article
    key={`${item.id}-${idx}`}
    className="classic-frame flex w-[280px] shrink-0 flex-col justify-between border border-[#DEDAD1] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B89B72] hover:shadow-[0_20px_42px_-22px_rgba(32,32,32,0.18)] sm:w-[360px] sm:p-6 md:w-[400px]"
  >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#EFECE6] pb-3">
                  <span className="text-[11px] tracking-[0.18em] text-[#B89B72]" aria-label="Five stars">
                    ★ ★ ★ ★ ★
                  </span>
                  <span className="text-[10px] tabular-nums tracking-[0.1em] text-[#777777]">
                    {String(idx % combined.length + 1).padStart(2, "0")} /{" "}
                    {String(combined.length).padStart(2, "0")}
                  </span>
                </div>

                <blockquote className="mt-4 font-display text-[1.2rem] italic leading-[1.38] text-[#202020] sm:text-[1.35rem]">
                  “{item.feedback}”
                </blockquote>
              </div>

              <div className="mt-5 border-t border-[#EFECE6] pt-3.5">
                <p className="text-xs font-medium text-[#202020]">{item.client_name}</p>
                <p className="mt-0.5 text-[11px] text-[#777777]">
                  {item.project_type}
                  {item.location ? ` \xB7 ${item.location}` : ""}
                </p>
              </div>
            </article>)}
        </div>
      </div>
    </section>;
}
export {
  TestimonialsMarquee
};
