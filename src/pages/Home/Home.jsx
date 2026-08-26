import Hero from "../../components/pages/Home/Hero/Hero.jsx";
import ObservatoryStatus from "../../components/pages/Home/ObservatoryStatus/ObservatoryStatus.jsx";
import FeaturedEvent from "../../components/pages/Home/FeaturedEvent/FeaturedEvent.jsx";
import WhyAttend from "../../components/pages/Home/WhyAttend/WhyAttend.jsx";
import InformationCards from "../../components/pages/Home/InformationCards/InformationCards.jsx";
import Gallery from "../../components/pages/Home/Gallery/Gallery.jsx";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <>
      <Hero />
      <div className={styles.statusWrapper}>
        <ObservatoryStatus />
      </div>

      <section className={styles.featuredSection}>
        <div className={styles.featuredHeader}>
          <div className={styles.featuredBanner}>Próximo Evento Destacado</div>
        </div>

        <div className={styles.featuredGrid}>
          <FeaturedEvent />
          <WhyAttend />
        </div>
      </section>

      <InformationCards />
      <Gallery />
    </>
  );
}
