import { useState, useEffect } from "react";
import { Table, Button, Modal, Form } from "react-bootstrap";
import api from "../api/api.js";

export const AdminUsuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editarUsuario, setEditarUsuario] = useState(null);
  const [form, setForm] = useState({ nombre:"", apellido:"", email:"", telefono:"", plan:"" });

  const fetchUsuarios = async () => {
    const res = await api.get("/usuarios");
    setUsuarios(res.data);
  };

  useEffect(() => { fetchUsuarios(); }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (editarUsuario) await api.put(`/usuarios/${editarUsuario._id}`, form);
    else await api.post("/usuarios", form);
    setShowModal(false);
    setForm({ nombre:"", apellido:"", email:"", telefono:"", plan:"" });
    setEditarUsuario(null);
    fetchUsuarios();
  };

  const handleEditar = usuario => { setEditarUsuario(usuario); setForm(usuario); setShowModal(true); };
  const handleEliminar = async id => { await api.delete(`/usuarios/${id}`); fetchUsuarios(); };

  return (
    <>
      <Button className="mb-3" onClick={() => setShowModal(true)}>Crear Usuario</Button>
      <Table striped bordered hover>
        <thead>
          <tr><th>Nombre</th><th>Email</th><th>Plan</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {usuarios.map(u => (
            <tr key={u._id}>
              <td>{u.nombre} {u.apellido}</td>
              <td>{u.email}</td>
              <td>{u.plan}</td>
              <td>
                <Button size="sm" onClick={() => handleEditar(u)}>Editar</Button>{" "}
                <Button size="sm" variant="danger" onClick={() => handleEliminar(u._id)}>Eliminar</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton><Modal.Title>{editarUsuario?"Editar":"Crear"} Usuario</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            {["nombre","apellido","email","telefono","plan"].map(field => (
              <Form.Group className="mb-2" key={field}>
                <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                <Form.Control name={field} value={form[field]} onChange={handleChange} required/>
              </Form.Group>
            ))}
            <Button type="submit">{editarUsuario?"Guardar cambios":"Crear"}</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};
