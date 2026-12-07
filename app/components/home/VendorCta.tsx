import Link from "next/link";

export default function VendorCta() {
  return (
    <section className="px-8 pb-28">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-8 rounded-[2rem] bg-ink px-6 py-14 text-surface md:px-12 md:py-20">
        <div className="flex min-w-0 flex-1 basis-[420px] flex-col gap-3.5">
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            Are you a wedding pro?
          </h2>
          <p className="max-w-[460px] text-[17px] leading-relaxed text-on-dark">
            Show your work to couples planning right now, and manage every
            inquiry from one simple dashboard.
          </p>
        </div>
        <Link
          href="/for-vendors"
          className="inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-full bg-surface px-8 font-medium text-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface sm:w-auto"
        >
          List your business
        </Link>
      </div>
    </section>
  );
}
