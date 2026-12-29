import Link from "next/link";

type Action = { label: string; href: string; primary?: boolean };

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: Action[];
  meta?: string;
  compact?: boolean;
};

export default function Hero({ eyebrow, title, description, actions = [], meta, compact = false }: Props) {
  return (
    <section className={`hero${compact ? " hero-compact" : ""}`}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="wrap relative z-10 grid gap-8 py-14 md:py-20 lg:grid-cols-[1.35fr_.65fr] lg:items-center lg:gap-12">
        <div>
          <p className="hero-anim hero-eyebrow" style={{ animationDelay: ".05s" }}>{eyebrow}</p>
          {meta && <p className="hero-anim hero-stat" style={{ animationDelay: ".1s" }}>{meta}</p>}
          <h1 className="hero-anim hero-title mt-3" style={{ animationDelay: ".15s" }}>{title}</h1>
          <p className="hero-anim hero-desc mt-5" style={{ animationDelay: ".25s" }}>{description}</p>
          {actions.length > 0 && (
            <div className="hero-anim hero-actions mt-7" style={{ animationDelay: ".35s" }}>
              {actions.map(a => a.primary
                ? <Link key={a.href} href={a.href} className="btn">{a.label}</Link>
                : <Link key={a.href} href={a.href} className="font-semibold underline underline-offset-4 hover:text-teal">{a.label}</Link>
              )}
            </div>
          )}
        </div>
        <div className="hero-anim hero-visual" aria-hidden="true" style={{ animationDelay: ".25s" }}>
          <svg viewBox="0 0 360 260" className="hero-svg">
            <circle className="hero-ring" cx="180" cy="130" r="100" />
            <circle className="hero-ring hero-ring-2" cx="180" cy="130" r="70" />
            <g className="hero-flow">
              <path d="M60 55 180 130" />
              <path d="M300 55 180 130" />
              <path d="M180 225 180 130" />
            </g>
            <circle className="hero-node" cx="60" cy="55" r="18" fill="#fff" stroke="var(--color-teal)" strokeWidth="2.5" />
            <circle cx="60" cy="55" r="6" fill="var(--color-teal)" />
            <circle className="hero-node hero-node-2" cx="300" cy="55" r="18" fill="#fff" stroke="var(--color-copper)" strokeWidth="2.5" />
            <circle cx="300" cy="55" r="6" fill="var(--color-copper)" />
            <circle className="hero-node hero-node-3" cx="180" cy="225" r="18" fill="#fff" stroke="var(--color-ink)" strokeWidth="2.5" />
            <circle cx="180" cy="225" r="6" fill="var(--color-ink)" />
            <circle cx="180" cy="130" r="34" fill="var(--color-ink)" />
            <g transform="translate(161 111) scale(0.6)"><path d="M36 14 19 36h11l-3 15 18-23H33z" fill="#fff" /></g>
          </svg>
          <div className="hero-tags"><span>Chemicals</span><span>Minerals</span><span>Energy</span></div>
        </div>
      </div>
    </section>
  );
}
