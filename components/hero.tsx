import Image from "next/image";
import { ArrowUpRight } from "./icons";
import { site, bookingLink } from "@/lib/site";
import styles from "./hero.module.css";

// One original, unretouched photograph across every viewport.
const heroPortrait = {
  src: "/images/isabella-hero.jpg",
  alt: "Retrato de Isabella Dias de blusa branca, sorrindo, em ambiente claro",
};

export function Hero() {
  return (
    <section className={styles.hero} id="inicio" tabIndex={-1} aria-labelledby="hero-heading">
      <div className={styles.photograph}>
        <Image {...heroPortrait} fill sizes="(max-width: 700px) 100vw, 78vw" loading="eager" fetchPriority="high" />
      </div>
      <div className={styles.overlay} aria-hidden="true" />
      <svg className={styles.orbit} viewBox="0 0 600 900" fill="none" aria-hidden="true">
        <path d="M26 895V290C26 130 137 24 295 24s279 106 279 266v605" stroke="currentColor" strokeWidth=".7" pathLength="1" data-draw data-delay="600" />
      </svg>
      <div className={styles.copy}>
        <p className={styles.eyebrow} data-reveal="up" data-delay="80"><span /> ISABELLA DIAS · NUTRICIONISTA EM MANAUS</p>
        <h1 className={styles.heading} id="hero-heading">
          <span data-reveal="line" data-delay="160">Performance</span>{" "}
          <span data-reveal="line" data-delay="280">com leveza,</span>{" "}
          <em data-reveal="line" data-delay="400">sem culpa.</em>
        </h1>
        <p className={styles.description} data-reveal="up" data-delay="520">Nutrição esportiva, clínica e comportamental — presencial em Manaus e online.</p>
        <a className={styles.cta} href={bookingLink()} target="_blank" rel="noopener noreferrer" data-reveal="up" data-delay="620">
          <span>Agendar consulta</span><span className={styles.ctaIcon}><ArrowUpRight /></span>
        </a>
        <p className={styles.availability} data-reveal="up" data-delay="700"><span /> Manaus presencial · Online para todo o Brasil</p>
      </div>
      <div className={styles.bottom}>
        <a className={styles.discover} href="#filosofia"><span className={styles.scrollLine} /><span>CONHEÇA OS FOCOS DO ATENDIMENTO</span></a>
        <p>{site.name} <span>{site.profession}</span></p>
        <span className={styles.edition}>ESPORTIVA · CLÍNICA · COMPORTAMENTAL</span>
      </div>
    </section>
  );
}
