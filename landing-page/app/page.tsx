import Link from "next/link";

import { ArrowIcon, BrandMark, CheckIcon, Wordmark } from "./components/brand";
import { CreateScreenPreview, HomeScreenPreview, ItineraryScreenPreview } from "./components/screen-previews";

const features = [
  {
    number: "01",
    title: "Every trip, in one pocket",
    copy: "Keep the dates and details for all your getaways close at hand. Current, next up, and someday soon.",
    icon: "stack",
  },
  {
    number: "02",
    title: "A plan with room to wander",
    copy: "Add the places and small moments you’re looking forward to, one day at a time.",
    icon: "pin",
  },
  {
    number: "03",
    title: "A little progress feels good",
    copy: "Check off the things you’ve done and keep the rest of the day open for discovery.",
    icon: "check",
  },
  {
    number: "04",
    title: "Yours, right on your device",
    copy: "Your plans are saved locally on your phone in this early version. No account to set up.",
    icon: "spark",
  },
];

function FeatureIcon({ icon }: { icon: string }) {
  const common = "size-6";
  if (icon === "stack") return <svg viewBox="0 0 24 24" fill="none" className={common}><path d="m12 3 8 4-8 4-8-4 8-4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="m4 11 8 4 8-4M4 15l8 4 8-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  if (icon === "pin") return <svg viewBox="0 0 24 24" fill="none" className={common}><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.5"/><circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.5"/></svg>;
  if (icon === "check") return <CheckIcon className={common} />;
  return <svg viewBox="0 0 24 24" fill="none" className={common}><path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7L12 2ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></svg>;
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <div className="bg-forest px-5 py-2 text-center text-[11px] font-medium tracking-[.01em] text-white/85 sm:px-8">
        A calmer way to keep your next getaway together <span className="mx-1 text-lime">✳</span> Made for the days you&apos;ll remember.
      </div>

      <header className="relative z-20 mx-auto flex max-w-[1240px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Wordmark />
        <nav aria-label="Main navigation" className="hidden items-center gap-9 text-[13px] font-medium text-[#52645a] md:flex">
          <a className="transition hover:text-forest" href="#how-it-works">The app</a>
          <a className="transition hover:text-forest" href="#features">Why PocketTrip</a>
          <a className="transition hover:text-forest" href="#download">Get the app</a>
        </nav>
        <a href="#download" className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/65 px-4 py-2.5 text-[11px] font-semibold text-forest transition hover:bg-white sm:px-5 sm:text-xs">
          Find your next trip <ArrowIcon className="size-3.5" />
        </a>
      </header>

      <section className="relative mx-auto grid max-w-[1240px] items-center gap-10 px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14 lg:grid-cols-[1fr_.95fr] lg:gap-8 lg:px-12 lg:pb-32 lg:pt-16">
        <div className="relative z-10 max-w-[640px]">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce3d6] bg-white/75 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.12em] text-forest sm:text-[11px]">
            <span className="size-1.5 rounded-full bg-[#a7bd79]" /> Your trip, taking shape
          </div>
          <h1 className="max-w-[690px] font-display text-[clamp(3.35rem,7vw,6.2rem)] leading-[.95] tracking-[-.065em] text-forest">
            Make room for <span className="relative inline-block italic text-[#718a61]">the good</span> parts.
          </h1>
          <p className="mt-7 max-w-[470px] text-[15px] leading-7 text-[#69766c] sm:text-[17px] sm:leading-[1.75]">
            The little café. The long walk. The one place you&apos;ve been saving for later. Keep your trip plans close, then go live them.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <a href="#download" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-forest px-6 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(24,60,50,.15)] transition hover:-translate-y-0.5 hover:bg-[#245142]">
              Get to know PocketTrip <ArrowIcon className="size-4 text-lime transition group-hover:translate-x-1" />
            </a>
            <span className="flex items-center gap-2 text-xs font-medium text-[#7a857b]"><span className="grid size-5 place-items-center rounded-full bg-[#e4eadf] text-forest">✳</span> A thoughtful little trip planner</span>
          </div>
          <div className="mt-12 flex items-center gap-3 border-t border-[#e2e5dd] pt-5 text-xs text-[#69766c] sm:mt-16">
            <div className="flex -space-x-2" aria-hidden="true">
              <span className="size-7 rounded-full border-2 border-[#f6f5f0] bg-[#d8ad8e]" />
              <span className="size-7 rounded-full border-2 border-[#f6f5f0] bg-[#789480]" />
              <span className="size-7 rounded-full border-2 border-[#f6f5f0] bg-[#e5c774]" />
            </div>
            <p><span className="font-semibold text-forest">For wherever you’re headed.</span> Start with one idea.</p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
          <div className="absolute -left-2 top-[15%] size-16 rounded-full border border-[#d9dfd3] sm:-left-5 sm:size-24" />
          <div className="absolute -right-2 bottom-[10%] size-20 rounded-full bg-[#e8e7d6] sm:-right-3 sm:size-28" />
          <div className="relative mx-auto grid min-h-[440px] w-full max-w-[520px] place-items-center sm:min-h-[530px]">
            <div className="absolute left-[6%] top-[7%] z-10 hidden w-[210px] -rotate-[9deg] rounded-[25px] border border-white/80 bg-white/90 p-3 shadow-[0_18px_55px_rgba(35,53,42,.12)] backdrop-blur sm:block">
              <div className="h-[110px] overflow-hidden rounded-[17px] bg-[#d9e4d7]">
                <div className="relative h-full bg-[radial-gradient(ellipse_at_75%_30%,#f4d58d_0_10%,transparent_10.5%),linear-gradient(150deg,#cedbd3_0_48%,#b8cdbd_48%_61%,#78967d_61%)]">
                  <div className="absolute bottom-2 left-2 rounded-full bg-white/80 px-2 py-1 text-[7px] font-bold uppercase tracking-[.12em] text-forest">A little Kyoto magic</div>
                </div>
              </div>
              <div className="flex items-center justify-between px-1 pb-1 pt-3"><div><p className="text-[9px] font-bold text-forest">The slow morning</p><p className="mt-1 text-[7px] text-[#889087]">Arashiyama · 8:30 am</p></div><span className="grid size-6 place-items-center rounded-full bg-[#e5ebdd] text-[10px] text-forest">↗</span></div>
            </div>
            <div className="absolute bottom-[7%] right-[1%] z-10 hidden w-[194px] rotate-[8deg] rounded-[22px] border border-white bg-white p-3 shadow-[0_18px_55px_rgba(35,53,42,.12)] sm:block">
              <div className="flex items-center justify-between"><p className="font-display text-[17px] text-forest">The little list</p><span className="rounded-full bg-[#eef2e9] px-2 py-1 text-[7px] font-semibold text-forest">3 of 5</span></div>
              <div className="mt-3 space-y-2.5"><MiniCheck text="Find a tiny coffee shop" done /><MiniCheck text="Wander without a map" /><MiniCheck text="Save room for dessert" /></div>
            </div>
            <div className="relative z-[1] -rotate-[3deg] rounded-[42px] bg-[#173b31] p-2 shadow-[0_35px_85px_rgba(23,38,32,.22)] sm:rotate-[2deg] sm:p-2.5">
              <HomeScreenPreview />
            </div>
          </div>
          <div className="absolute right-[2%] top-[3%] hidden items-center gap-2 rounded-full border border-[#e1e4dc] bg-white/90 px-3 py-2 text-[9px] font-semibold text-forest shadow-sm sm:flex"><span className="text-[#9eac78]">✳</span> Made for the moments in between</div>
        </div>
      </section>

      <section id="how-it-works" className="relative bg-[#e9eee5] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="mx-auto max-w-[600px] text-center">
            <p className="eyebrow">A pocket-sized kind of clarity</p>
            <h2 className="section-title mt-4">A few plans. A lot of possibility.</h2>
            <p className="mx-auto mt-4 max-w-[470px] text-sm leading-6 text-[#718077] sm:text-[15px]">See your trip, sketch out the day, and leave a little space for what you find along the way.</p>
          </div>
          <div className="mx-auto mt-14 grid max-w-[1000px] items-end gap-8 md:grid-cols-3 md:gap-5 lg:mt-16 lg:gap-8">
            <div className="md:translate-y-7"><HomeScreenPreview /><p className="mx-auto mt-5 max-w-[230px] text-center"><span className="block text-sm font-semibold text-forest">All your getaways</span><span className="mt-1 block text-xs leading-5 text-[#778278]">See what&apos;s next at a glance.</span></p></div>
            <div><ItineraryScreenPreview /><p className="mx-auto mt-5 max-w-[230px] text-center"><span className="block text-sm font-semibold text-forest">Your days, your way</span><span className="mt-1 block text-xs leading-5 text-[#778278]">Keep the details together, without overplanning.</span></p></div>
            <div className="md:translate-y-7"><CreateScreenPreview /><p className="mx-auto mt-5 max-w-[230px] text-center"><span className="block text-sm font-semibold text-forest">Start with a place</span><span className="mt-1 block text-xs leading-5 text-[#778278]">Add the dates. The rest can come later.</span></p></div>
          </div>
          <p className="mt-12 text-center text-[10px] text-[#899287]">Interface previews · features shown reflect the current app experience</p>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="grid gap-11 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div className="max-w-[460px]">
            <p className="eyebrow">The PocketTrip feeling</p>
            <h2 className="section-title mt-4">Less keeping track. More being there.</h2>
            <p className="mt-5 text-sm leading-7 text-[#6d7a70] sm:text-[15px]">A good trip isn&apos;t a perfect spreadsheet. PocketTrip gives the useful details a home, so you can spend less time looking for the plan and more time in the moment.</p>
            <div className="mt-7 flex items-center gap-2 text-xs font-semibold text-forest"><span className="grid size-6 place-items-center rounded-full bg-[#e7eddf] text-[#718a61]">✳</span> Keep what matters, leave room for the rest.</div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <article key={feature.number} className="group rounded-[23px] border border-[#e6e8e1] bg-white/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#d4ddce] hover:bg-white hover:shadow-[0_16px_40px_rgba(24,60,50,.06)] sm:p-6">
                <div className="mb-8 flex items-center justify-between"><span className="grid size-11 place-items-center rounded-[16px] bg-[#eaf0e5] text-forest transition group-hover:bg-forest group-hover:text-lime"><FeatureIcon icon={feature.icon} /></span><span className="text-[10px] font-bold tracking-[.12em] text-[#a2aca0]">{feature.number}</span></div>
                <h3 className="font-display text-[22px] leading-[1.1] tracking-[-.04em] text-forest">{feature.title}</h3>
                <p className="mt-3 text-xs leading-[1.7] text-[#79847a] sm:text-[13px]">{feature.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="download" className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[30px] bg-forest px-6 py-14 text-center sm:rounded-[38px] sm:px-12 sm:py-20">
          <div className="absolute -left-16 -top-28 size-64 rounded-full border border-white/[.08] sm:-left-6 sm:size-80" />
          <div className="absolute -bottom-40 -right-24 size-96 rounded-full border border-white/[.08]" />
          <div className="absolute left-[13%] top-[24%] hidden size-2 rounded-full bg-lime/65 sm:block" />
          <div className="absolute bottom-[24%] right-[17%] hidden size-1.5 rounded-full bg-[#efc99f] sm:block" />
          <div className="relative mx-auto max-w-[680px]">
            <span className="mx-auto grid size-12 place-items-center rounded-[17px] bg-white/10 text-lime"><BrandMark className="size-10" /></span>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[.2em] text-lime">Your next little adventure</p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[.98] tracking-[-.06em] text-white">It starts with somewhere.</h2>
            <p className="mx-auto mt-4 max-w-[440px] text-sm leading-6 text-white/70">PocketTrip is being made for iOS and Android. Store links will appear here when the app is ready to download.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <StorePlaceholder platform="App Store" icon="●" />
              <StorePlaceholder platform="Google Play" icon="▶" />
            </div>
            <p className="mt-5 text-[10px] text-white/45">Download buttons are placeholders and aren&apos;t active yet.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e2e5dd] px-5 py-7 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4"><Wordmark /><span className="hidden h-5 w-px bg-[#dce1d8] sm:block" /><span className="text-[11px] text-[#899287]">A little more room for the good parts.</span></div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium text-[#6e7b70]"><Link className="hover:text-forest" href="/privacy">Privacy draft</Link><Link className="hover:text-forest" href="/terms">Terms draft</Link><span className="text-[#b1b8af]">© PocketTrip</span></div>
        </div>
      </footer>
    </main>
  );
}

function MiniCheck({ text, done = false }: { text: string; done?: boolean }) {
  return <div className="flex items-center gap-2 text-[8px] text-[#6f7c71]"><span className={`grid size-3.5 place-items-center rounded-full ${done ? "bg-forest text-lime" : "border border-[#cdd6c9]"}`}>{done && <CheckIcon className="size-2.5" />}</span><span className={done ? "line-through opacity-60" : ""}>{text}</span></div>;
}

function StorePlaceholder({ platform, icon }: { platform: string; icon: string }) {
  return <div role="note" aria-label={`${platform} download link coming soon`} className="inline-flex min-w-[176px] items-center justify-start gap-3 rounded-[14px] border border-white/20 bg-white/[.08] px-4 py-3 text-left text-white">
    <span className="grid size-8 place-items-center text-xl">{icon}</span>
    <span><span className="block text-[8px] text-white/60">COMING SOON TO</span><span className="mt-0.5 block text-sm font-semibold tracking-tight">{platform}</span></span>
  </div>;
}
