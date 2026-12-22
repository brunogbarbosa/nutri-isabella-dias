"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import styles from "./faq-section.module.css";

const questions = [
  {
    question: "Como faço para começar?",
    answer:
      "Chame no WhatsApp pelo botão desta página e conte o seu objetivo. A partir daí, vocês combinam a consulta presencial em Manaus ou online.",
  },
  {
    question: "Quais são os focos da Isabella?",
    answer:
      "Nutrição esportiva, clínica e comportamental: performance no treino, cuidado com a saúde e uma relação mais leve com a comida.",
  },
  {
    question: "O atendimento é presencial ou online?",
    answer:
      "Os dois: presencial em Manaus (AM) e online. É só chamar no WhatsApp e indicar a modalidade que prefere.",
  },
  {
    question: "Onde encontro a Isabella no Instagram?",
    answer:
      <>O perfil é <a href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a>.</>,
  },
];

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(1);

  return (
    <div className={styles.list} data-reveal>
      {questions.map((item, index) => {
        const expanded = active === index;

        return (
          <div className={styles.item} key={item.question}>
            <h3>
              <button
                className={styles.question}
                type="button"
                id={`faq-button-${index}`}
                aria-expanded={expanded}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setActive(current => current === index ? null : index)}
              >
                <span>{item.question}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>
            <div
              className={styles.answer}
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              aria-hidden={!expanded}
              inert={!expanded}
              data-open={expanded}
            >
              <div className={styles.answerClip}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
