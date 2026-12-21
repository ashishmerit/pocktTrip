import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowIcon, Wordmark } from "./brand";

export function LegalShell({ title, summary, children }: { title: string; summary: string; children: ReactNode }) {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-[1080px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Wordmark />
        <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-[#dfe4dc] bg-white/70 px-4 py-2.5 text-xs font-semibold text-forest transition hover:bg-white"><span className="rotate-180"><ArrowIcon className="size-3.5" /></span> Back to home</Link>
      </header>
      <div className="mx-auto max-w-[1080px] px-5 pb-16 pt-10 sm:px-8 sm:pt-16 lg:px-12">
        <div className="rounded-[26px] border border-[#e4e7df] bg-white/75 p-5 sm:rounded-[34px] sm:p-10 lg:p-14">
          <div className="max-w-[740px]">
            <p className="eyebrow">PocketTrip · working draft</p>
            <h1 className="mt-4 font-display text-[clamp(2.8rem,7vw,5rem)] leading-[.95] tracking-[-.065em] text-forest">{title}</h1>
            <p className="mt-5 max-w-[660px] text-sm leading-7 text-[#66746a] sm:text-base">{summary}</p>
            <div className="mt-7 rounded-[16px] border border-[#e9dcb6] bg-[#faf5e7] px-4 py-3.5 text-xs leading-6 text-[#705e33] sm:px-5">
              <strong className="font-semibold">Draft for review.</strong> Fill every bracketed placeholder and have qualified counsel review this document for the operator, release, and applicable jurisdictions before publication. This draft does not establish or guarantee legal compliance.
            </div>
          </div>
          <div className="legal-content mt-10 max-w-[760px] border-t border-[#e5e8e2] pt-7 sm:mt-12 sm:pt-9">{children}</div>
        </div>
        <footer className="flex flex-col gap-4 px-1 py-7 sm:flex-row sm:items-center sm:justify-between">
          <Wordmark />
          <nav aria-label="Legal pages" className="flex gap-5 text-xs font-medium text-[#6f7c71]"><Link className="hover:text-forest" href="/privacy">Privacy draft</Link><Link className="hover:text-forest" href="/terms">Terms draft</Link></nav>
        </footer>
      </div>
    </main>
  );
}
