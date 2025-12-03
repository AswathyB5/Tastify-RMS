import React from "react";
import { Table, Badge, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import Aside from "../components/Aside";

const Staff = () => {
  const staffMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "Head Chef",
      email: "sarah.johnson@dineflow.com",
      phone: "(555) 123-4567",
      status: "Active",
      joinedDate: "2022-01-15",
      avatar: "https://picsum.photos/seed/sarah/100/100.jpg",
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Sous Chef",
      email: "michael.chen@dineflow.com",
      phone: "(555) 234-5678",
      status: "Active",
      joinedDate: "2022-03-22",
      avatar: "https://picsum.photos/seed/michael/100/100.jpg",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Waitress",
      email: "emily.rodriguez@dineflow.com",
      phone: "(555) 345-6789",
      status: "On Leave",
      joinedDate: "2022-05-10",
      avatar: "https://picsum.photos/seed/emily/100/100.jpg",
    },
    {
      id: 4,
      name: "David Kim",
      position: "Bartender",
      email: "david.kim@dineflow.com",
      phone: "(555) 456-7890",
      status: "Active",
      joinedDate: "2022-07-30",
      avatar: "https://picsum.photos/seed/david/100/100.jpg",
    },
  ];

  return (
    <div className="d-flex min-vh-100">
      <Aside />
      <main className="col-md-9 col-lg-10 ms-sm-auto px-md-4 p-4 overflow-auto">
        <div className="container-fluid">
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
            <div>
              <h1 className="display-6 fw-bold mb-1">Staff Management</h1>
              <p className="text-muted">
                Manage your restaurant staff, view schedules, and track
                performance.
              </p>
            </div>
            <button className="btn btn-primary">
              <span className="material-symbols-outlined me-2">add</span>
              Add New Staff
            </button>
          </div>

          <div className="row mb-4">
            <div className="col-md-4 mb-3 mb-md-0">
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <span className="material-symbols-outlined text-muted">
                    search
                  </span>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search by name..."
                />
              </div>
            </div>

            <div className="col-md-8 d-flex flex-wrap gap-2 align-items-center">
              <button
                className="btn btn-sm"
                style={{
                  backgroundColor: "rgba(13, 110, 253, 0.1)",
                  color: "#0d6efd",
                }}
              >
                All
              </button>
              <button className="btn btn-sm btn-outline-secondary">
                Active
              </button>
              <button className="btn btn-sm btn-outline-secondary">
                On Leave
              </button>
            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="table-responsive">
              <Table hover responsive className="align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>AVATAR</th>
                    <th>NAME</th>
                    <th>POSITION</th>
                    <th>EMAIL</th>
                    <th>PHONE</th>
                    <th>STATUS</th>
                    <th>JOINED</th>
                    <th className="text-end">ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {staffMembers.map((staff) => (
                    <tr key={staff.id}>
                      <td>
                        <img
                          src={staff.avatar}
                          alt={staff.name}
                          className="rounded-circle"
                          style={{
                            width: "40px",
                            height: "40px",
                            objectFit: "cover",
                          }}
                        />
                      </td>

                      <td className="fw-medium">{staff.name}</td>
                      <td>{staff.position}</td>
                      <td>{staff.email}</td>
                      <td>{staff.phone}</td>

                      <td>
                        <Badge
                          bg={
                            staff.status === "Active"
                              ? "success"
                              : staff.status === "On Leave"
                              ? "warning"
                              : "secondary"
                          }
                        >
                          {staff.status}
                        </Badge>
                      </td>

                      <td>{new Date(staff.joinedDate).toLocaleDateString()}</td>

                      <td className="text-end">
                        <div className="d-flex justify-content-end gap-2">
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            style={{ textDecoration: "none" }}
                          >
                            <span className="material-symbols-outlined">edit</span>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            style={{ textDecoration: "none" }}
                          >
                            <span className="material-symbols-outlined">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Staff;
