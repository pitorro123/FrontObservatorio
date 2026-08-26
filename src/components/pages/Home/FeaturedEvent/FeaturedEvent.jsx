import { Clock, CalendarDays, MapPin } from "lucide-react";
import Button from "../../../common/Button/Button.jsx";
import { eventoDestacado } from "../../../../data/events.js";
import styles from "./FeaturedEvent.module.css";

export default function FeaturedEvent() {
  return (
    <article className={styles.card}>
      {eventoDestacado.imagen && (
        <div className={styles.imageWrap}>
          <img
            src={eventoDestacado.imagen}
            alt={eventoDestacado.titulo}
            className={styles.image}
          />
        </div>
      )}
      <div className={styles.info}>
        <h3 className={styles.infoTitle}>{eventoDestacado.titulo}</h3>
        <p className={styles.infoDescription}>{eventoDestacado.descripcion}</p>

        <ul className={styles.meta}>
          <li className={styles.metaItem}>
            <Clock className={styles.metaIcon} aria-hidden="true" />
            {eventoDestacado.hora}
          </li>
          <li className={styles.metaItem}>
            <CalendarDays className={styles.metaIcon} aria-hidden="true" />
            {eventoDestacado.fecha}
          </li>
          <li className={styles.metaItem}>
            <MapPin className={styles.metaIcon} aria-hidden="true" />
            {eventoDestacado.lugar}
          </li>
        </ul>

        <Button to="/eventos" variant="primary" className={styles.btn}>
          Inscribirme
        </Button>
      </div>
    </article>
  );
}
