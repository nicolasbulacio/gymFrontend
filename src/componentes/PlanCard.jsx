import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export const PlanCard = ({ plan }) => {
  const navigate = useNavigate();
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>{plan.nombre}</Card.Title>
        <Card.Text>{plan.descripcion}</Card.Text>
        <Button onClick={() => navigate(plan.ruta)}>Ver Detalle</Button>
      </Card.Body>
    </Card>
  );
};
