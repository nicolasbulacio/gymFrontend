import { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import api from "../api/api.js";
import { useNavigate } from "react-router-dom";

export const Registro = () => {
  const [form, setForm] = useState({ nombre:"", apellido:"", email:"", password:"", telefono:"", plan:"" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await api.post("/usuarios", form);
      alert("Registro exitoso!");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Error al registrarse");
    }
  };

  return (
    <Container className="mt-5" style={{ maxWidth: "500px" }}>
      <h2>Registro de Usuario</h2>
      {error && <p className="text-danger">{error}</p>}
      <Form onSubmit={handleSubmit}>
        {["nombre","apellido","email","password","telefono","plan"].map(field => (
          <Form.Group className="mb-2" key={field}>
            <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
            <Form.Control
              type={field==="password"?"password":"text"}
              name={field}
              value={form[field]}
              onChange={handleChange}
              required
            />
          </Form.Group>
        ))}
        <Button type="submit">Registrarse</Button>
      </Form>
    </Container>
  );
};
