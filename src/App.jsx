import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./pages/Home/Home.jsx";
import Eventos from "./pages/Eventos/Eventos.jsx";
import Semillero from "./pages/Semillero/Semillero.jsx";
import Galeria from "./pages/Galeria/Galeria.jsx";
import SobreNosotros from "./pages/SobreNosotros/SobreNosotros.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="/semillero" element={<Semillero />} />
        <Route path="/galeria" element={<Galeria />} />
        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
      </Route>
    </Routes>
  );
}
