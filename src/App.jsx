import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { NavbarGimnasio } from "./componentes/NavbarGimnasio.jsx";
import { FooterGimnasio } from "./componentes/FooterGimnasio.jsx";
import { Inicio } from "./paginas/Inicio.jsx";
import { Login } from "./paginas/Login.jsx";
import { Registro } from "./paginas/Registro.jsx";
import { DetallePlan } from "./paginas/DetallePlan.jsx";
import { AdminPanel } from "./paginas/AdminPanel.jsx";
import { AcercaDe } from "./paginas/AcercaDe.jsx";
import { Contacto } from "./paginas/Contacto.jsx";
import { Error404 } from "./paginas/Error404.jsx";

function App() {
  return (
    <Router>
      <NavbarGimnasio />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/detalle-plan/:planNombre" element={<DetallePlan />} />
        <Route path="/admin/*" element={<AdminPanel />} />
        <Route path="/acerca" element={<AcercaDe />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<Error404 />} />
      </Routes>
      <FooterGimnasio />
    </Router>
  );
}

export default App;
