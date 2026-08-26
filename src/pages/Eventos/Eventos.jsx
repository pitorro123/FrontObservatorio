import { Clock, CalendarDays, MapPin } from "lucide-react";
import Button from "../../components/common/Button/Button.jsx";
import { eventos } from "../../data/events.js";
import styles from "./Eventos.module.css";

export default function Eventos() {
  return (
    <section className={styles.raiz}>
      <h1 className={styles.title}>Eventos</h1>
      <p className={styles.subtitle}>
        Consulta el calendario de observaciones, conferencias y talleres abiertos a
        la comunidad.
      </p>

      <div className={styles.grid}>
        {eventos.map((evento) => (
          <article key={evento.id} className={styles.card}>
            {evento.imagen && (
              <div className={styles.cardImageWrap}>
                <img
                  src={evento.imagen}
                  alt={evento.titulo}
                  className={styles.cardImage}
                />
              </div>
            )}
            <div className={styles.cardBody}>
              <h2 className={styles.cardTitle}>{evento.titulo}</h2>
              <p className={styles.cardDesc}>{evento.descripcion}</p>

              <ul className={styles.cardMeta}>
                <li className={styles.metaItem}>
                  <Clock className={styles.metaIcon} aria-hidden="true" />
                  {evento.hora}
                </li>
                <li className={styles.metaItem}>
                  <CalendarDays className={styles.metaIcon} aria-hidden="true" />
                  {evento.fecha}
                </li>
                <li className={styles.metaItem}>
                  <MapPin className={styles.metaIcon} aria-hidden="true" />
                  {evento.lugar}
                </li>
              </ul>

              <Button variant="primary" className={styles.cardBtn}>
                Inscribirme
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
