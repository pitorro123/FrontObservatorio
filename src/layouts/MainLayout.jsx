import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar/Navbar.jsx";
import Footer from "../components/layout/Footer/Footer.jsx";
import styles from "./MainLayout.module.css";

export default function MainLayout() {
  return (
    <div className={styles.raiz}>
      <Navbar />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
