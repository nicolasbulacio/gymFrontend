import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import api from "../api/api.js";
import { PlanCard } from "../componentes/PlanCard.jsx";
import { ProductoCard } from "../componentes/ProductoCard.jsx";
import { ComentarioCard } from "../componentes/ComentarioCard.jsx";

export const Inicio = () => {
  const [productos, setProductos] = useState([]);
  const [comentarios, setComentarios] = useState([]);
  const [clima, setClima] = useState(null);

  useEffect(() => {
    api.get("/productos").then(res => setProductos(res.data));
    api.get("/comentarios").then(res => setComentarios(res.data));

    fetch("https://api.openweathermap.org/data/2.5/weather?q=Buenos Aires&appid=TU_API_KEY&units=metric&lang=es")
      .then(res => res.json())
      .then(data => setClima(data));
  }, []);

  const planes = [
    { nombre: "Musculación", descripcion: "Solo musculación", ruta: "/detalle-plan/musculacion" },
    { nombre: "Clases", descripcion: "Solo clases", ruta: "/detalle-plan/clases" },
    { nombre: "Full", descripcion: "Full", ruta: "/detalle-plan/full" },
  ];

  return (
    <Container className="mt-5">
      <h2>Bienvenido a GimnasioFit</h2>
      {clima && <p>Clima actual: {clima.main.temp}°C, {clima.weather[0].description}</p>}

      <h3>Planes</h3>
      <Row>{planes.map((plan,i)=><Col key={i} md={4}><PlanCard plan={plan} /></Col>)}</Row>

      <h3 className="mt-4">Productos</h3>
      <Row>{productos.map(prod=><Col key={prod._id} md={4}><ProductoCard producto={prod} /></Col>)}</Row>

      <h3 className="mt-4">Comentarios</h3>
      {comentarios.map(c=><ComentarioCard key={c._id} comentario={c} />)}
    </Container>
  );
};
