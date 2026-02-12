import { useState, useEffect } from "react";
import { Table, Button, Modal, Form } from "react-bootstrap";
import api from "../api/api.js";

export const AdminProductos = () => {
  const [productos, setProductos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editarProducto, setEditarProducto] = useState(null);
  const [form, setForm] = useState({ nombre:"", descripcion:"", precio:"" });

  // Obtener productos
  const fetchProductos = async () => {
    const res = await api.get("/productos");
    setProductos(res.data);
  };

  useEffect(()=>{ fetchProductos(); }, []);

  const handleChange = e => setForm({...form,[e.target.name]:e.target.value});

  const handleSubmit = async e => {
    e.preventDefault();
    if (editarProducto) await api.put(`/productos/${editarProducto._id}`, form);
    else await api.post("/productos", form);
    setShowModal(false);
    setForm({ nombre:"", descripcion:"", precio:"" });
    setEditarProducto(null);
    fetchProductos();
  };

  const handleEditar = producto => { setEditarProducto(producto); setForm(producto); setShowModal(true); };
  const handleEliminar = async id => { await api.delete(`/productos/${id}`); fetchProductos(); };

  return (
    <>
      <Button className="mb-3" onClick={()=>setShowModal(true)}>Crear Producto</Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p=>(
            <tr key={p._id}>
              <td>{p.nombre}</td>
              <td>{p.descripcion}</td>
              <td>${p.precio}</td>
              <td>
                <Button size="sm" onClick={()=>handleEditar(p)}>Editar</Button>{" "}
                <Button size="sm" variant="danger" onClick={()=>handleEliminar(p._id)}>Eliminar</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={()=>setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editarProducto?"Editar Producto":"Crear Producto"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            {["nombre","descripcion","precio"].map(field=>(
              <Form.Group className="mb-2" key={field}>
                <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                <Form.Control
                  name={field}
                  type={field==="precio"?"number":"text"}
                  value={form[field]}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            ))}
            <Button type="submit">{editarProducto?"Guardar cambios":"Crear"}</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};
