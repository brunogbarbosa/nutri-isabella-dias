import Image from "next/image";
import { Hero } from "@/components/hero";
import { Essence } from "@/components/essence";
import { Process } from "@/components/process";
import { AboutIsabella } from "@/components/about-isabella";
import { MotionDirector } from "@/components/motion-director";
import { ValuesMarquee } from "@/components/values-marquee";
import { Header } from "@/components/site-interactions";
import { FAQSection } from "@/components/faq-section";
import { ArrowUpRight, InstagramIcon, LeafIcon, Monogram, WhatsappIcon } from "@/components/icons";
import { site, bookingLink } from "@/lib/site";

const consultationLinks = [
  {
    label: "Presencial",
    title: "Em Manaus",
    text: "Consulta presencial em Manaus (AM). Chame no WhatsApp para agendar o seu horário.",
    cta: "Agendar consulta presencial",
    href: bookingLink("presencial"),
    Icon: WhatsappIcon,
  },
  {
    label: "Online",
    title: "De onde você estiver",
    text: "Consulta online, com a mesma atenção ao seu treino, à sua saúde e à sua relação com a comida.",
    cta: "Agendar consulta online",
    href: bookingLink("online"),
    Icon: ArrowUpRight,
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Essence />
        <ValuesMarquee />
        <Process />
        <AboutIsabella />

        <section className="journey-section" id="primeiro-passo" tabIndex={-1} aria-labelledby="journey-heading">
          <div className="section-shell">
            <div className="section-kicker" data-reveal><span>04 / CONSULTA</span></div>
            <div className="journey-heading">
              <h2 id="journey-heading" data-reveal>Agende sua <em>consulta</em></h2>
              <p data-reveal>Escolha a modalidade que combina com a sua rotina: presencial em Manaus ou online.</p>
            </div>
            <div className="journey-grid">
              {consultationLinks.map(({ label, title, text, cta, href, Icon }) => (
                <article key={label} data-reveal>
                  <div className="location-top"><span>{label}</span><Icon /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
                    {cta}<ArrowUpRight />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="editorial-pause" aria-labelledby="pause-heading">
          <div className="pause-photo">
            <Image src="/images/isabella-editorial.jpg" alt="Isabella Dias de blusa creme, sorrindo e segurando uma bebida verde, com folhagem ao fundo" fill sizes="(max-width: 700px) 100vw, 52vw" />
          </div>
          <div className="pause-shade" aria-hidden="true" />
          <div className="pause-copy" data-reveal>
            <LeafIcon />
            <h2 id="pause-heading">Sem culpa. Com constância:<br />nutrição para a <em>sua vida real.</em></h2>
          </div>
        </section>

        <FAQSection />

        <section className="contact-section" id="contato" tabIndex={-1} aria-labelledby="contact-heading">
          <div className="contact-orbits" aria-hidden="true"><span /><span /><span /></div>
          <div className="section-shell contact-inner" data-reveal>
            <span className="eyebrow">ISABELLA DIAS · NUTRICIONISTA EM MANAUS</span>
            <h2 id="contact-heading">Vamos<br /><em>conversar?</em></h2>
            <p>Chame a Isabella no WhatsApp e conte o seu objetivo: presencial em Manaus ou online.</p>
            <a className="button button-light" href={bookingLink()} target="_blank" rel="noopener noreferrer">
              Agendar consulta <span className="button-icon"><ArrowUpRight /></span>
            </a>
            <a className="contact-number" href={site.instagram} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> {site.instagramHandle}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="footer-main">
          <a className="brand" href="#inicio">
            <Monogram />
            <span><strong>{site.name}</strong>{" "}<small>{site.profession}</small></span>
          </a>
          <a className="footer-instagram" href={site.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> {site.instagramHandle} <ArrowUpRight />
          </a>
        </div>
        <div className="footer-wordmark" aria-hidden="true">ISABELLA DIAS</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="#inicio">VOLTAR AO TOPO ↑</a>
        </div>
      </footer>

      <a className="floating-whatsapp" href={bookingLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar com Isabella Dias pelo WhatsApp">
        <WhatsappIcon /><span>Vamos conversar</span>
      </a>
      <MotionDirector />
    </>
  );
}
