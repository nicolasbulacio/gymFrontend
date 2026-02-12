import { useState, useEffect } from "react";
import { Table, Button, Modal, Form } from "react-bootstrap";
import api from "../api/api.js";

export const AdminClases = () => {
  const [clases, setClases] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editarClase, setEditarClase] = useState(null);
  const [form, setForm] = useState({ detalle:"", profesor:"", fecha:"", hora:"" });

  // Obtener clases del backend
  const fetchClases = async () => {
    const res = await api.get("/clases");
    setClases(res.data);
  };

  useEffect(() => { fetchClases(); }, []);

  const handleChange = e => setForm({...form,[e.target.name]:e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    if (editarClase) await api.put(`/clases/${editarClase._id}`, form);
    else await api.post("/clases", form);
    setShowModal(false);
    setForm({ detalle:"", profesor:"", fecha:"", hora:"" });
    setEditarClase(null);
    fetchClases();
  };

  const handleEditar = clase => { setEditarClase(clase); setForm(clase); setShowModal(true); };
  const handleEliminar = async id => { await api.delete(`/clases/${id}`); fetchClases(); };

  return (
    <>
      <Button className="mb-3" onClick={()=>setShowModal(true)}>Crear Clase</Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Detalle</th>
            <th>Profesor</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clases.map(c=>(
            <tr key={c._id}>
              <td>{c.detalle}</td>
              <td>{c.profesor}</td>
              <td>{c.fecha}</td>
              <td>{c.hora}</td>
              <td>
                <Button size="sm" onClick={()=>handleEditar(c)}>Editar</Button>{" "}
                <Button size="sm" variant="danger" onClick={()=>handleEliminar(c._id)}>Eliminar</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={()=>setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editarClase ? "Editar Clase" : "Crear Clase"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            {["detalle","profesor","fecha","hora"].map(field=>(
              <Form.Group className="mb-2" key={field}>
                <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                <Form.Control
                  name={field}
                  type={field==="fecha"?"date":field==="hora"?"time":"text"}
                  value={form[field]}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            ))}
            <Button type="submit">{editarClase?"Guardar cambios":"Crear"}</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};
