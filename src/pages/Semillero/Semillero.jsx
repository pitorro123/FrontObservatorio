import { GraduationCap, Telescope, BookOpen, Users } from "lucide-react";
import Button from "../../components/common/Button/Button.jsx";
import styles from "./Semillero.module.css";

const pilares = [
  {
    icon: Telescope,
    titulo: "Práctica observacional",
    descripcion:
      "Sesiones guiadas de observación con telescopios y equipos del observatorio.",
  },
  {
    icon: BookOpen,
    titulo: "Formación teórica",
    descripcion:
      "Fundamentos de astronomía, astrofísica y métodos de investigación.",
  },
  {
    icon: Users,
    titulo: "Comunidad activa",
    descripcion:
      "Grupo de estudiantes y docentes que participan en proyectos y encuentros.",
  },
];

export default function Semillero() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.heroIconWrap}>
            <GraduationCap className={styles.heroIcon} aria-hidden="true" />
          </span>
          <h1 className={styles.heroTitle}>Semillero de astronomía</h1>
          <p className={styles.heroDescription}>
            Nuestro semillero de astronomía ofrece aprendizaje y experiencias en
            astronomía para estudiantes apasionados por el universo.
          </p>
          <Button to="/eventos" variant="ghost" className={styles.heroBtn}>
            Ver próximas actividades
          </Button>
        </div>
      </section>

      <section className={styles.pilaresSection}>
        <div className={styles.pilaresGrid}>
          {pilares.map((pilar) => (
            <div key={pilar.titulo} className={styles.pilarCard}>
              <span className={styles.pilarIconWrap}>
                <pilar.icon className={styles.pilarIcon} aria-hidden="true" />
              </span>
              <h2 className={styles.pilarTitle}>{pilar.titulo}</h2>
              <p className={styles.pilarDescription}>{pilar.descripcion}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
