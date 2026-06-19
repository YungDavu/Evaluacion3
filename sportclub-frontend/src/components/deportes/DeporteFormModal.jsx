import { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";

const initialForm = {
  name: "",
  description: "",
  status: true,
};

function DeporteFormModal({ show, handleClose, handleSave, selectedDeporte }) {
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (selectedDeporte) {
      setFormData({
        name: selectedDeporte.name || "",
        description: selectedDeporte.description || "",
        status: selectedDeporte.status !== undefined ? selectedDeporte.status : true,
      });
    } else {
      setFormData(initialForm);
    }
  }, [selectedDeporte, show]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    handleSave(formData);
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton className="bg-light">
        <Modal.Title className="fw-bold">
          {selectedDeporte ? "Editar Deporte" : "Nuevo Deporte"}
        </Modal.Title>
      </Modal.Header>
      <Form onSubmit={onSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Nombre del Deporte</Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="Ej. Natación, Tenis..."
              value={formData.name}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Descripción (Opcional)</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              placeholder="Detalles sobre el deporte..."
              value={formData.description}
              onChange={handleChange}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Check
              type="switch"
              id="modal-status-switch"
              label={formData.status ? "Deporte Activo" : "Deporte Inactivo"}
              name="status"
              checked={formData.status}
              onChange={handleChange}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={handleClose}>
            Cancelar
          </Button>
          <Button variant="primary" type="submit">
            {selectedDeporte ? "Guardar Cambios" : "Crear Deporte"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default DeporteFormModal;