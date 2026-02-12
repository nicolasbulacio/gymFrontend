import { Container, Row, Col, Card } from "react-bootstrap";

export const AcercaDe = () => {
  const equipo = [
    { nombre:"Juan", foto:"/fotos/juan.jpg" },
    { nombre:"Ana", foto:"/fotos/ana.jpg" },
    { nombre:"Luis", foto:"/fotos/luis.jpg" },
  ];

  return (
    <Container className="mt-5">
      <h2>Acerca de Nosotros</h2>
      <p>Somos un equipo dedicado a crear la mejor experiencia para tu gimnasio.</p>
      <Row>
        {equipo.map(miembro => (
          <Col key={miembro.nombre} md={4} className="mb-3">
            <Card>
              <Card.Img variant="top" src={miembro.foto} />
              <Card.Body><Card.Title>{miembro.nombre}</Card.Title></Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};
