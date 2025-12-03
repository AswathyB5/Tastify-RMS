import React from "react";
import { Table, Badge, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import Aside from "../components/Aside";

const ReservationAd = () => {
  const reservations = [
    {
      id: "#RES-001",
      name: "John Smith",
      guests: 4,
      date: "2024-12-15",
      time: "7:00 PM",
      phone: "(555) 123-4567",
      status: "Confirmed",
      badge: "success",
      avatar: "https://randomuser.me/api/portraits/men/10.jpg",
    },
    {
      id: "#RES-002",
      name: "Sarah Williams",
      guests: 2,
      date: "2024-12-15",
      time: "8:30 PM",
      phone: "(555) 234-5678",
      status: "Pending",
      badge: "warning",
      avatar: "https://randomuser.me/api/portraits/women/20.jpg",
    },
    {
      id: "#RES-003",
      name: "Michael Brown",
      guests: 6,
      date: "2024-12-16",
      time: "6:30 PM",
      phone: "(555) 345-6789",
      status: "Confirmed",
      badge: "success",
      avatar: "https://randomuser.me/api/portraits/men/30.jpg",
    },
    {
      id: "#RES-004",
      name: "Emma Johnson",
      guests: 3,
      date: "2024-12-14",
      time: "7:30 PM",
      phone: "(555) 456-7890",
      status: "Completed",
      badge: "secondary",
      avatar: "https://randomuser.me/api/portraits/women/40.jpg",
    },
    {
      id: "#RES-005",
      name: "David Martinez",
      guests: 5,
      date: "2024-12-17",
      time: "8:00 PM",
      phone: "(555) 567-8901",
      status: "Cancelled",
      badge: "danger",
      avatar: "https://randomuser.me/api/portraits/men/50.jpg",
    },
  ];

  return (
    <div className="d-flex min-vh-100">
      <Aside />
      <main className="col-md-9 col-lg-10 ms-sm-auto px-md-4 p-4 overflow-auto">
        <div className="container-fluid">
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
            <div>
              <h1 className="display-6 fw-bold mb-1">Reservations Management</h1>
              <p className="text-muted">View and manage all restaurant table reservations.</p>
            </div>
            <button className="btn btn-primary">
              <span className="material-symbols-outlined me-2">add</span>
              Add Reservation
            </button>
          </div>

          <div className="row mb-4">
            <div className="col-md-4 mb-3 mb-md-0">
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <span className="material-symbols-outlined text-muted">search</span>
                </span>
                <input type="text" className="form-control border-start-0" placeholder="Search by name or phone..." />
              </div>
            </div>

            <div className="col-md-8 d-flex flex-wrap gap-2 align-items-center">
              <button className="btn btn-sm" style={{ backgroundColor: "rgba(13, 110, 253, 0.1)", color: "#0d6efd" }}>
                All
              </button>
              <button className="btn btn-sm btn-outline-secondary">Confirmed</button>
              <button className="btn btn-sm btn-outline-secondary">Pending</button>
              <button className="btn btn-sm btn-outline-secondary">Completed</button>
            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="table-responsive">
              <Table hover responsive className="align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>RESERVATION ID</th>
                    <th>GUEST NAME</th>
                    <th>GUESTS</th>
                    <th>DATE & TIME</th>
                    <th>PHONE</th>
                    <th>STATUS</th>
                    <th className="text-end">ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {reservations.map((res, index) => (
                    <tr key={index}>
                      <td className="fw-semibold">{res.id}</td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            src={res.avatar}
                            alt={res.name}
                            className="rounded-circle"
                            width="36"
                            height="36"
                            style={{ objectFit: "cover" }}
                          />
                          <span>{res.name}</span>
                        </div>
                      </td>
                      <td>{res.guests} persons</td>
                      <td>{res.date} {res.time}</td>
                      <td>{res.phone}</td>
                      <td>
                        <Badge bg={res.badge}>{res.status}</Badge>
                      </td>
                      <td className="text-end">
                        <div className="d-flex justify-content-end gap-2">
                          <button className="btn btn-sm btn-outline-secondary" style={{ textDecoration: "none" }}>
                            <span className="material-symbols-outlined">edit</span>
                          </button>
                          <button className="btn btn-sm btn-outline-danger" style={{ textDecoration: "none" }}>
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

export default ReservationAd;
