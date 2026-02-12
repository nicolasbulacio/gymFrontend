import { Container, Row, Col } from "react-bootstrap";

export const FooterGimnasio = () => (
  <footer className="bg-dark text-light mt-5 p-4">
    <Container>
      <Row>
        <Col md={4}>
          <h5>Redes sociales</h5>
          <p>Facebook | Instagram | Twitter</p>
        </Col>
        <Col md={4}>
          <h5>Contacto</h5>
          <p>Tel: 123-456-789</p>
          <p>Email: contacto@gimnasio.com</p>
        </Col>
        <Col md={4}>
          <h5>Ubicación</h5>
          <p>Calle Falsa 123, Ciudad</p>
        </Col>
      </Row>
    </Container>
  </footer>
);
