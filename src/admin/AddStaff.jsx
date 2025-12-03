import React from "react";
import { Modal, Button, Form } from "react-bootstrap";

const AddStaff = ({ show, handleClose }) => {
  const onSubmit = (e) => {
    e.preventDefault();
    handleClose(); // UI-only
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold">
            <span className="material-symbols-outlined me-2">person_add</span>
            Add New Staff
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control placeholder="Enter full name" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Position</Form.Label>
            <Form.Control placeholder="e.g. Head Chef" />
          </Form.Group>

          <div className="row">
            <div className="col-md-6 mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="staff@example.com" />
            </div>
            <div className="col-md-6 mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control placeholder="+91 9999999999" />
            </div>
          </div>

          <Form.Group className="mb-3">
            <Form.Label>Join Date</Form.Label>
            <Form.Control type="date" />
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
            Add Staff
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default AddStaff;
