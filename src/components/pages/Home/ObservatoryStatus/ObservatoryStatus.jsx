import { Building2, Sparkles, ArrowRight } from "lucide-react";
import { estadoObservatorio } from "../../../../data/observatory.js";
import styles from "./ObservatoryStatus.module.css";

export default function ObservatoryStatus() {
  return (
    <section className={styles.raiz}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <h2 className={styles.title}>{estadoObservatorio.titulo}</h2>
          <p className={styles.description}>{estadoObservatorio.descripcion}</p>
          <a href="#calculo-condiciones" className={styles.link}>
            {estadoObservatorio.linkLabel}
            <ArrowRight className={styles.linkIcon} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.statusCard}>
          <span className={`${styles.iconCircle} ${styles.iconBlue}`}>
            <Building2 className={styles.iconSvg} aria-hidden="true" />
          </span>
          <div>
            <p className={styles.statusLabel}>{estadoObservatorio.estado.etiqueta}</p>
            <p className={styles.statusValue}>{estadoObservatorio.estado.valor}</p>
            <p className={styles.statusDesc}>{estadoObservatorio.estado.descripcion}</p>
          </div>
        </div>

        <div className={styles.statusCard}>
          <span className={`${styles.iconCircle} ${styles.iconEmerald}`}>
            <Sparkles className={styles.iconSvgEmerald} aria-hidden="true" />
          </span>
          <div>
            <p className={styles.statusLabel}>{estadoObservatorio.condiciones.etiqueta}</p>
            <p className={styles.statusValue}>{estadoObservatorio.condiciones.valor}</p>
            <p className={styles.statusDesc}>{estadoObservatorio.condiciones.descripcion}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
