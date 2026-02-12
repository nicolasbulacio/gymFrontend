import { useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Form, Button } from "react-bootstrap";
import emailjs from "emailjs-com";

export const DetallePlan = () => {
  const { planNombre } = useParams();
  const [form, setForm] = useState({ nombre:"", email:"", mensaje:"" });

  const handleChange = e => setForm({...form,[e.target.name]:e.target.value});

  const handleSubmit = e => {
    e.preventDefault();
    emailjs.send('TU_SERVICE_ID','TU_TEMPLATE_ID', {...form, plan:planNombre}, 'TU_USER_ID');
    alert("Consulta enviada, pronto nos contactaremos.");
    setForm({ nombre:"", email:"", mensaje:"" });
  }

  return (
    <Container className="mt-5">
      <h2>Plan {planNombre}</h2>
      <p>Formulario de consulta para este plan:</p>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-2"><Form.Label>Nombre</Form.Label><Form.Control name="nombre" value={form.nombre} onChange={handleChange} required /></Form.Group>
        <Form.Group className="mb-2"><Form.Label>Email</Form.Label><Form.Control type="email" name="email" value={form.email} onChange={handleChange} required /></Form.Group>
        <Form.Group className="mb-2"><Form.Label>Mensaje</Form.Label><Form.Control as="textarea" name="mensaje" value={form.mensaje} onChange={handleChange} required /></Form.Group>
        <Button type="submit">Enviar</Button>
      </Form>
    </Container>
  );
};
