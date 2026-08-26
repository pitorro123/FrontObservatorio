import { Building2, Target, Eye } from "lucide-react";
import styles from "./SobreNosotros.module.css";

export default function SobreNosotros() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.heroIconWrap}>
            <Building2 className={styles.heroIcon} aria-hidden="true" />
          </span>
          <h1 className={styles.heroTitle}>
            Sobre el Observatorio Astronómico del ITM
          </h1>
          <p className={styles.heroDescription}>
            El observatorio astronómico del ITM es un espacio dedicado a la
            divulgación, investigación y formación astronómica. Aquí puedes
            descubrir todo lo que hacemos.
          </p>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.cardsGrid}>
          <div className={styles.card}>
            <span className={styles.cardIconWrap}>
              <Target className={styles.cardIcon} aria-hidden="true" />
            </span>
            <h2 className={styles.cardTitle}>Misión</h2>
            <p className={styles.cardDescription}>
              Acercar la astronomía a la comunidad del ITM y de la ciudad mediante
              observaciones, formación y proyectos de investigación abiertos al
              público.
            </p>
          </div>

          <div className={styles.card}>
            <span className={styles.cardIconWrap}>
              <Eye className={styles.cardIcon} aria-hidden="true" />
            </span>
            <h2 className={styles.cardTitle}>Visión</h2>
            <p className={styles.cardDescription}>
              Ser un referente regional en divulgación astronómica, formando
              nuevas generaciones interesadas en la ciencia y el estudio del
              universo.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
