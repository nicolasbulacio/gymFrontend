import { Card } from "react-bootstrap";

export const ComentarioCard = ({ comentario }) => (
  <Card className="mb-2">
    <Card.Body>
      <Card.Text>"{comentario.texto}"</Card.Text>
      <Card.Subtitle className="text-muted">- {comentario.autor}</Card.Subtitle>
    </Card.Body>
  </Card>
);
