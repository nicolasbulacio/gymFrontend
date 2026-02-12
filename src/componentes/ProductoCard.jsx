import { Card } from "react-bootstrap";

export const ProductoCard = ({ producto }) => (
  <Card className="mb-3">
    <Card.Body>
      <Card.Title>{producto.nombre}</Card.Title>
      <Card.Text>Precio: ${producto.precio}</Card.Text>
      <Card.Text>{producto.descripcion}</Card.Text>
    </Card.Body>
  </Card>
);
