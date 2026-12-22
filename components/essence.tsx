import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Nutrição clínica", detail: "Acompanhamento nutricional voltado à saúde e à qualidade de vida, com orientação individualizada para a sua realidade.", Icon: LeafIcon },
  { title: "Nutrição esportiva", detail: "Alimentação alinhada ao treino e à rotina de quem pratica atividade física, com constância e equilíbrio.", Icon: MotionIcon },
  { title: "Dieta acessível", detail: "Comida de verdade, sem complicação e sem custo desnecessário: uma alimentação saudável, possível e sustentável.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Para a vida<br /><em>real.</em></h2>
          <p className={styles.note} data-reveal>A Naiana acredita que a alimentação saudável precisa caber na sua rotina, na sua realidade e nos seus objetivos — sem dietas malucas e sem complicação.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como agendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
