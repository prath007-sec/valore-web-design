// Simple top-of-page heading for inner pages (server component).
export default function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="bg-background pt-36 pb-4 text-foreground sm:pt-40">
      <div className="mx-auto max-w-[1140px] px-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{eyebrow}</span>
        <h1 className="mt-3 font-sans text-[clamp(2.4rem,5.5vw,4.25rem)] font-bold uppercase leading-[1] tracking-[-0.035em]">
          {title}
          <span className="text-[#D4AF37]">.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">{intro}</p>
      </div>
    </section>
  );
}
