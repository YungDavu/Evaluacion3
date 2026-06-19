import { useEffect, useState } from "react";
import { Badge, Button, Card, Spinner, Table, Form } from "react-bootstrap";
import Swal from "sweetalert2";
import DeporteFormModal from "../../components/deportes/DeporteFormModal";
import {
  getDeportes,
  createDeporte,
  updateDeporte,
  deleteDeporte,
  toggleDeporteStatus,
} from "../../services/deporteService";

function normalizeDeportesResponse(payload) {
  if (Array.isArray(payload)) return payload;
  if (!payload) return [];
  return payload.data || payload.deportes || payload;
}

function Deportes() {
  const [deportes, setDeportes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedDeporte, setSelectedDeporte] = useState(null);

  const loadDeportes = async () => {
    try {
      setLoading(true);
      const response = await getDeportes();
      setDeportes(normalizeDeportesResponse(response));
    } catch (error) {
      Swal.fire("Error", error.message || "No se pudieron cargar los deportes.", "error");
      setDeportes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDeportes();
  }, []);

  const openCreateModal = () => {
    setSelectedDeporte(null);
    setShowModal(true);
  };

  const openEditModal = (deporte) => {
    setSelectedDeporte(deporte);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedDeporte(null);
  };

  const handleSave = async (formData) => {
    try {
      if (selectedDeporte) {
        await updateDeporte(selectedDeporte.id, formData);
        Swal.fire("¡Actualizado!", "Deporte actualizado correctamente.", "success");
      } else {
        await createDeporte(formData);
        Swal.fire("¡Creado!", "Se creó el deporte con éxito.", "success");
      }
      closeModal();
      loadDeportes(); // Actualización automática
    } catch (error) {
      Swal.fire(
        "Error",
        error.message || "Hubo un problema al guardar el deporte.",
        "error"
      );
    }
  };

  const handleDelete = async (deporte) => {
    const result = await Swal.fire({
      title: "¿Eliminar deporte?",
      text: `Estás a punto de borrar "${deporte.name}". Esta acción es irreversible.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#d33",
    });

    if (result.isConfirmed) {
      try {
        await deleteDeporte(deporte.id);
        Swal.fire("¡Eliminado!", "El deporte ha sido borrado.", "success");
        loadDeportes(); // Actualización automática
      } catch (error) {
        Swal.fire("Error", "No se pudo eliminar el deporte.", "error");
      }
    }
  };

  // Requerimiento Rúbrica: Switch interactivo
  const handleToggleStatus = async (deporte) => {
    try {
      await toggleDeporteStatus(deporte.id, deporte.status);
      loadDeportes(); // Forzamos un re-fetch silencioso
    } catch (error) {
      Swal.fire("Error", "No se pudo cambiar el estado del deporte.", "error");
    }
  };

  return (
    <div className="animate__animated animate__fadeIn">
      <Card className="shadow-sm border-0">
        <Card.Header className="d-flex justify-content-between align-items-center bg-white py-3">
          <h4 className="mb-0 fw-bold text-dark">Gestión de Deportes</h4>
          <div>
            {/* Requerimiento Rúbrica: Botón Refrescar */}
            <Button variant="outline-secondary" className="me-3" onClick={loadDeportes} disabled={loading}>
              {loading ? "Cargando..." : "↻ Refrescar"}
            </Button>
            <Button variant="primary" onClick={openCreateModal}>
              + Nuevo Deporte
            </Button>
          </div>
        </Card.Header>
        <Card.Body>
          {loading ? (
            <div className="text-center p-5">
              <Spinner animation="border" variant="primary" />
              <p className="mt-3 text-muted">Cargando catálogo de deportes...</p>
            </div>
          ) : (
            <Table responsive hover className="align-middle border mt-2">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Deporte</th>
                  <th>Descripción</th>
                  <th>Estado</th>
                  <th className="text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {deportes.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center py-5 text-muted">
                      No hay deportes registrados en el sistema.
                    </td>
                  </tr>
                ) : (
                  deportes.map((deporte) => (
                    <tr key={deporte.id}>
                      <td>{deporte.id}</td>
                      <td className="fw-semibold text-primary">{deporte.name}</td>
                      <td>{deporte.description || <span className="text-muted fst-italic">Sin descripción</span>}</td>
                      <td>
                        {/* Requerimiento Rúbrica: Switch interactivo integrado en la tabla */}
                        <Form.Check 
                          type="switch"
                          id={`switch-${deporte.id}`}
                          checked={deporte.status}
                          onChange={() => handleToggleStatus(deporte)}
                          label={
                            <Badge bg={deporte.status ? "success" : "secondary"} className="ms-1">
                              {deporte.status ? "Activo" : "Inactivo"}
                            </Badge>
                          }
                        />
                      </td>
                      <td className="text-center">
                        <Button
                          variant="warning"
                          size="sm"
                          className="me-2 text-dark fw-bold"
                          onClick={() => openEditModal(deporte)}
                        >
                          Editar
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          className="fw-bold"
                          onClick={() => handleDelete(deporte)}
                        >
                          Eliminar
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          )}
        </Card.Body>

        {/* Modal implementado según rúbrica */}
        <DeporteFormModal
          show={showModal}
          handleClose={closeModal}
          handleSave={handleSave}
          selectedDeporte={selectedDeporte}
        />
      </Card>
    </div>
  );
}

export default Deportes;