import { Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export const Error404 = () => {
  const navigate = useNavigate();
  return (
    <Container className="mt-5 text-center">
      <h1>404</h1>
      <p>Página no encontrada</p>
      <Button onClick={()=>navigate("/")}>Volver al inicio</Button>
    </Container>
  );
};
