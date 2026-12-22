import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import { bookingLink } from "@/lib/site";
import styles from "./process.module.css";

const steps = [
  { number: "01", title: "Primeira conversa", description: "Você chama no WhatsApp, conta o seu objetivo e escolhe entre a consulta presencial em Manaus ou online." },
  { number: "02", title: "Plano para a sua rotina", description: "A estratégia é montada a partir da sua rotina, do seu treino e da sua relação com a comida." },
  { number: "03", title: "Constância e ajustes", description: "O acompanhamento segue com ajustes ao longo do caminho, sem culpa e sem buscar perfeição." },
];

export function Process() {
  return (
    <section className={styles.section} id="como-funciona" tabIndex={-1} aria-labelledby="process-heading">
      <div className="section-kicker" data-reveal><span>02 / COMO FUNCIONA</span></div>
      <div className={styles.introduction}>
        <h2 id="process-heading" data-reveal>Como funciona<br /><em>o atendimento</em></h2>
        <p data-reveal>Atendimento presencial em Manaus e online, com focos em nutrição esportiva, clínica e comportamental.</p>
      </div>
      <ol className={styles.steps} aria-label="Etapas do atendimento">
        {steps.map((step,index)=>(
          <li key={step.number} className={styles.step} data-reveal="up" data-delay={index*120}>
            <div className={styles.stepTop}><span className={styles.number}>{step.number}</span><span className={styles.line} /><span className={styles.point} /></div>
            <h3>{step.title}</h3><p>{step.description}</p>
            <span className={styles.icon} aria-hidden="true">{index===1?<MotionIcon />:<LeafIcon />}</span>
          </li>
        ))}
      </ol>
      <a className="text-link" href={bookingLink()} target="_blank" rel="noopener noreferrer" data-reveal>Agendar pelo WhatsApp <ArrowUpRight /></a>
    </section>
  );
}
