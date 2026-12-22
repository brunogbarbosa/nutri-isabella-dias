import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Nutrição esportiva", detail: "Alimentação pensada para o seu treino: energia para render, recuperar e evoluir com constância.", Icon: MotionIcon },
  { title: "Nutrição clínica", detail: "Cuidado com a sua saúde no dia a dia, com um plano individualizado para a sua rotina e os seus objetivos.", Icon: LeafIcon },
  { title: "Nutrição comportamental", detail: "Um olhar para a sua relação com a comida: menos culpa e perfeição, mais leveza e constância.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Comer bem,<br />viver <em>leve.</em></h2>
          <p className={styles.note} data-reveal>A proposta é um plano que cabe na sua vida real — no treino, no trabalho e na mesa — sem culpa e sem perfeição.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
