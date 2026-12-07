export function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-ivory">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-8 px-5 py-12 sm:px-8 sm:py-14 md:flex-row md:items-end md:justify-between lg:px-12 lg:py-16">
        <p className="max-w-md font-sans text-[11px] leading-relaxed tracking-wide text-stone">
          © 2026 XQUISITE-FASHION. Portfolio Demo by Schwarz Labs
        </p>
        <p className="font-sans text-[11px] tracking-[0.16em] text-stone uppercase">
          Developed by Schwarz Labs
        </p>
      </div>
    </footer>
  );
}
