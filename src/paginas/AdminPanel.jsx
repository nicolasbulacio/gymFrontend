import { Container, Nav } from "react-bootstrap";
import { Link, Routes, Route } from "react-router-dom";
import { AdminUsuarios } from "./AdminUsuarios.jsx";
import { AdminClases } from "./AdminClases.jsx";
import { AdminProductos } from "./AdminProductos.jsx";

export const AdminPanel = () => {
  return (
    <Container className="mt-4">
      <h2>Panel de Administración</h2>
      <Nav variant="tabs">
        <Nav.Item><Nav.Link as={Link} to="usuarios">Usuarios</Nav.Link></Nav.Item>
        <Nav.Item><Nav.Link as={Link} to="clases">Clases</Nav.Link></Nav.Item>
        <Nav.Item><Nav.Link as={Link} to="productos">Productos</Nav.Link></Nav.Item>
      </Nav>
      <Routes>
        <Route path="usuarios" element={<AdminUsuarios />} />
        <Route path="clases" element={<AdminClases />} />
        <Route path="productos" element={<AdminProductos />} />
      </Routes>
    </Container>
  );
};
