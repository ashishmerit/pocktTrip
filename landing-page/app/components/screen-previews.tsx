import type { ReactNode } from "react";

import { CheckIcon } from "./brand";

function PhoneFrame({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  return (
    <div className={`relative mx-auto w-full max-w-[274px] rounded-[2.6rem] border-[7px] border-[#14271f] bg-[#14271f] p-[5px] shadow-[0_30px_70px_rgba(22,38,31,.2)] ${className}`}>
      <span className="sr-only">{label}</span>
      <div className="absolute left-1/2 top-[10px] z-20 h-[18px] w-[78px] -translate-x-1/2 rounded-full bg-[#14271f]" />
      <div className="relative min-h-[472px] overflow-hidden rounded-[2rem] bg-[#f7f7f1]">{children}</div>
    </div>
  );
}

function PhoneStatus() {
  return (
    <div className="flex items-center justify-between px-5 pb-3 pt-3 text-[8px] font-semibold text-[#25372e]">
      <span>9:41</span>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2 w-3 rounded-[2px] border border-current" />
        <span className="h-2 w-2 rounded-full bg-current" />
      </span>
    </div>
  );
}

export function HomeScreenPreview() {
  return (
    <PhoneFrame label="PocketTrip home screen preview">
      <PhoneStatus />
      <div className="px-4 pb-5 pt-2">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[.16em] text-[#748077]">YOUR LITTLE ESCAPE</p>
            <h3 className="mt-1 font-display text-[26px] leading-none tracking-[-.05em] text-forest">Hello, traveler.</h3>
          </div>
          <span className="grid size-9 place-items-center rounded-full bg-[#e4ebde] text-sm">✳</span>
        </div>
        <div className="relative overflow-hidden rounded-[20px] bg-forest p-4 text-white">
          <div className="absolute -right-8 -top-9 size-28 rounded-full bg-[#d7e56b]/15" />
          <div className="absolute -bottom-8 right-4 size-24 rounded-full border border-white/15" />
          <div className="relative">
            <p className="text-[8px] font-bold uppercase tracking-[.16em] text-[#d7e56b]">UP NEXT</p>
            <h4 className="mt-2 font-display text-[27px] leading-none">Kyoto, Japan</h4>
            <p className="mt-2 text-[9px] text-white/70">May 18 — May 23, 2027</p>
            <div className="mt-5 flex items-center gap-2 text-[8px] text-white/80"><span className="text-[#d7e56b]">⌖</span><span>3 planned moments</span><span className="size-0.5 rounded-full bg-white/50" /><span>0 completed</span><span className="ml-auto rounded-full bg-white/10 px-2.5 py-1.5">View trip ↗</span></div>
          </div>
        </div>
        <div className="mb-3 mt-5 flex items-center justify-between">
          <h4 className="font-display text-[20px] tracking-[-.04em] text-forest">Your trips</h4>
          <span className="text-[8px] font-semibold text-[#718077]">SEE ALL ↗</span>
        </div>
        <TripRow color="bg-[#e9d4b4]" city="Lisbon" country="Portugal" dates="Jun 12 – Jun 17" />
        <TripRow color="bg-[#c6d7d2]" city="Copenhagen" country="Denmark" dates="Aug 02 – Aug 06" />
      </div>
    </PhoneFrame>
  );
}

function TripRow({ color, city, country, dates }: { color: string; city: string; country: string; dates: string }) {
  return (
    <div className="mb-2 flex items-center gap-3 rounded-[14px] border border-[#e7e8e0] bg-white p-2.5">
      <span className={`grid size-10 shrink-0 place-items-center rounded-[11px] ${color}`}>
        <span className="size-5 rounded-full border border-forest/40" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-bold text-[#23362d]">{city}, {country}</span>
        <span className="mt-1 block text-[8px] text-[#818a81]">{dates}</span>
      </span>
      <span className="text-[12px] text-[#829087]">›</span>
    </div>
  );
}

export function ItineraryScreenPreview() {
  return (
    <PhoneFrame label="PocketTrip itinerary screen preview">
      <PhoneStatus />
      <div className="px-4 pb-5 pt-2">
        <div className="mb-5 flex items-center gap-2 text-[9px] font-semibold text-[#718077]"><span>‹</span><span>ALL TRIPS</span></div>
        <div className="relative mb-4 h-[133px] overflow-hidden rounded-[18px] bg-[#d8e4dc]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_24%,#f5d990_0_9%,transparent_9.5%),linear-gradient(155deg,#cad8d1_0_42%,#a9c4b6_42%_58%,#d9e2d5_58%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-[#183c32]/60 to-transparent" />
          <div className="absolute bottom-3 left-3 text-white">
            <p className="text-[7px] font-bold uppercase tracking-[.16em]">YOUR ITINERARY</p>
            <h3 className="mt-1 font-display text-[23px] leading-none">Kyoto, Japan</h3>
          </div>
        </div>
        <div className="mb-4 flex items-center justify-between">
          <div><p className="text-[8px] font-bold uppercase tracking-[.14em] text-[#818a81]">DAY 1 · MAY 18</p><h4 className="mt-1 font-display text-[20px] text-forest">Your plans</h4></div>
          <span className="rounded-full bg-[#e8eee4] px-2.5 py-1.5 text-[8px] font-semibold text-forest">3 plans</span>
        </div>
        <div className="space-y-3">
          <ActivityRow time="08:30" title="Walk through the Arashiyama bamboo grove" done />
          <ActivityRow time="14:00" title="Tea ceremony in Gion" />
          <ActivityRow time="17:30" title="Sunset at Fushimi Inari" />
        </div>
        <div className="mt-5 rounded-[13px] bg-forest px-3 py-2.5 text-center text-[9px] font-semibold text-white">+ Add an activity</div>
      </div>
    </PhoneFrame>
  );
}

function ActivityRow({ time, title, done = false }: { time: string; title: string; done?: boolean }) {
  return (
    <div className="flex gap-2.5">
      <span className="w-[31px] pt-1 text-[7px] font-semibold text-[#7c877e]">{time}</span>
      <span className="relative flex flex-1 gap-2.5 border-l border-[#dfe4dc] pb-3 pl-3 last:pb-0">
        <span className={`absolute -left-[4px] top-1 size-[7px] rounded-full ${done ? "bg-[#92a36d]" : "bg-white ring-1 ring-[#afbaae]"}`} />
        <span className={`grid size-7 shrink-0 place-items-center rounded-[9px] ${done ? "bg-[#e4ecdc] text-forest" : "bg-[#f2e5d4] text-[#7c5e3f]"}`}>
          {done ? <CheckIcon className="size-3" /> : <span className="text-[9px]">✦</span>}
        </span>
        <span className={`pt-1 text-[9px] font-bold leading-[1.4] ${done ? "text-[#6e7e72] line-through" : "text-[#26392f]"}`}>{title}</span>
      </span>
    </div>
  );
}

export function CreateScreenPreview() {
  return (
    <PhoneFrame label="PocketTrip create-trip screen preview">
      <PhoneStatus />
      <div className="px-4 pb-5 pt-2">
        <div className="mb-6 flex items-center gap-2 text-[9px] font-semibold text-[#718077]"><span>‹</span><span>BACK TO TRIPS</span></div>
        <p className="text-[8px] font-bold uppercase tracking-[.16em] text-[#829087]">A NEW ADVENTURE</p>
        <h3 className="mt-2 max-w-[170px] font-display text-[29px] leading-[.98] tracking-[-.04em] text-forest">Where to next?</h3>
        <div className="mt-6 space-y-3">
          <PreviewField label="DESTINATION" value="Kyoto, Japan" icon="⌖" />
          <div className="grid grid-cols-2 gap-2.5"><PreviewField label="STARTS" value="May 18, 2026" icon="↗" /><PreviewField label="ENDS" value="May 23, 2026" icon="↘" /></div>
        </div>
        <div className="mt-5 rounded-[14px] border border-[#e7e8e0] bg-white p-3.5">
          <p className="text-[7px] font-bold uppercase tracking-[.14em] text-[#7f8980]">YOUR TRIP, YOUR PACE</p>
          <p className="mt-2 text-[9px] leading-[1.6] text-[#5d6c62]">Pick your dates, then add the little things you&apos;re excited to do whenever you&apos;re ready.</p>
        </div>
        <div className="mt-5 flex items-center justify-center gap-2 rounded-[13px] bg-forest px-3 py-3 text-[9px] font-semibold text-white">Create trip <span className="text-[#d7e56b]">↗</span></div>
      </div>
    </PhoneFrame>
  );
}

function PreviewField({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="rounded-[12px] border border-[#e1e5dd] bg-white px-2.5 py-2.5">
      <p className="text-[6px] font-bold uppercase tracking-[.13em] text-[#899188]">{label}</p>
      <div className="mt-1.5 flex items-center justify-between gap-1"><span className="truncate text-[8px] font-semibold text-[#283a31]">{value}</span><span className="text-[10px] text-[#718779]">{icon}</span></div>
    </div>
  );
}
