import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

export const NavbarGimnasio = () => {
  const { usuario, logout } = useContext(AuthContext);

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="/">GimnasioFit</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link href="/">Inicio</Nav.Link>
            <Nav.Link href="/acerca">Acerca de</Nav.Link>
            <Nav.Link href="/contacto">Contacto</Nav.Link>
            {usuario?.rol === "admin" && <Nav.Link href="/admin">Administración</Nav.Link>}
          </Nav>
          <Nav>
            {usuario ? (
              <Button variant="outline-light" onClick={logout}>Cerrar sesión</Button>
            ) : (
              <Nav.Link href="/login">Login</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
