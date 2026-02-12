import { Card, Button } from "react-bootstrap";

export const ClaseCard = ({ clase, onReservar }) => (
  <Card className="mb-3">
    <Card.Body>
      <Card.Title>{clase.detalle}</Card.Title>
      <Card.Text>Profesor: {clase.profesor}</Card.Text>
      <Card.Text>Fecha: {clase.fecha} - Hora: {clase.hora}</Card.Text>
      {onReservar && <Button onClick={() => onReservar(clase)}>Reservar</Button>}
    </Card.Body>
  </Card>
);
