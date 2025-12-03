import React from "react";
import { Modal, Button, Form } from "react-bootstrap";

const AddReserve = ({ show, handleClose }) => {
  const onSubmit = (e) => {
    e.preventDefault();
    handleClose(); // UI-only
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold">
            <span className="material-symbols-outlined me-2">event_note</span>
            Add Reservation
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Guest Name</Form.Label>
            <Form.Control placeholder="Guest name" />
          </Form.Group>

          <div className="row">
            <div className="col-md-4 mb-3">
              <Form.Label>Guests</Form.Label>
              <Form.Control type="number" min="1" defaultValue={1} />
            </div>
            <div className="col-md-4 mb-3">
              <Form.Label>Date</Form.Label>
              <Form.Control type="date" />
            </div>
            <div className="col-md-4 mb-3">
              <Form.Label>Time</Form.Label>
              <Form.Control type="time" />
            </div>
          </div>

          <Form.Group className="mb-3">
            <Form.Label>Phone</Form.Label>
            <Form.Control placeholder="Contact number" />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="outline-secondary"
            onClick={handleClose}
            style={{ textDecoration: "none" }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            style={{ textDecoration: "none" }}
          >
            Add Reservation
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default AddReserve;
