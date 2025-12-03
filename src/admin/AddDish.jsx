import React from "react";
import { Modal, Button, Form } from "react-bootstrap";

const AddDish = ({ show, handleClose }) => {
  const onSubmit = (e) => {
    e.preventDefault();
    handleClose(); 
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Form onSubmit={onSubmit}>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold">
            <span className="material-symbols-outlined me-2">add_circle</span>
            Add New Dish
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Dish Name</Form.Label>
            <Form.Control placeholder="Enter dish name" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Select>
              <option>Appetizers</option>
              <option>Main Course</option>
              <option>Desserts</option>
            </Form.Select>
          </Form.Group>

          <div className="row">
            <div className="col-md-6 mb-3">
              <Form.Label>Price (₹)</Form.Label>
              <Form.Control type="number" step="0.01" placeholder="0.00" />
            </div>
            <div className="col-md-6 mb-3">
              <Form.Label>Available</Form.Label>
              <div>
                <Form.Check type="checkbox" defaultChecked />
              </div>
            </div>
          </div>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Optional description"
            />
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
            Add Dish
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default AddDish;
