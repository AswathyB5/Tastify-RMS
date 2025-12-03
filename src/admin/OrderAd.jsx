import React from "react";
import { Tabs, Tab, Table, Button, Badge } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import Aside from "../components/Aside";

const OrderAd = () => {
  const orders = [
    {
      id: "#DF-1024",
      details: "2x Burger, 1x Fries (Table 7)",
      total: "₹45.50",
      status: "New",
      badge: "primary",
      assignedImg: "https://randomuser.me/api/portraits/women/10.jpg",
      action: "Accept",
    },
    {
      id: "#DF-1023",
      details: "1x Pizza, 2x Soda (Delivery)",
      total: "₹28.00",
      status: "Being Prepared",
      badge: "warning",
      assignedImg: "https://randomuser.me/api/portraits/women/44.jpg",
      action: "Mark Ready",
    },
    {
      id: "#DF-1022",
      details: "3x Pasta, 1x Salad (Table 2)",
      total: "₹62.75",
      status: "Ready",
      badge: "success",
      assignedImg: "https://randomuser.me/api/portraits/men/12.jpg",
      action: "Complete",
    },
    {
      id: "#DF-1021",
      details: "2x Soup, 1x Bread (Table 5)",
      total: "₹18.25",
      status: "Completed",
      badge: "secondary",
      assignedImg: "https://randomuser.me/api/portraits/men/33.jpg",
      action: "View Details",
    },
    {
      id: "#DF-1020",
      details: "1x Steak, 1x Wine (Table 9)",
      total: "₹75.00",
      status: "Cancelled",
      badge: "danger",
      assignedImg: "https://randomuser.me/api/portraits/men/45.jpg",
      action: "View Details",
    },
  ];

  return (
    <div className="d-flex min-vh-100">
      <Aside />
      <main className="col-md-9 col-lg-10 ms-sm-auto px-md-4 p-4 overflow-auto">
        <div className="container-fluid">
          <div className="mb-4">
            <h1 className="display-6 fw-bold mb-1">Orders Management</h1>
            <p className="text-muted">
              Monitor and manage all incoming kitchen orders in real-time.
            </p>
          </div>

          <Tabs defaultActiveKey="all" className="mb-3">
            <Tab eventKey="all" title="All"></Tab>
            <Tab eventKey="new" title="New"></Tab>
            <Tab eventKey="progress" title="In Progress"></Tab>
            <Tab eventKey="ready" title="Ready"></Tab>
            <Tab eventKey="completed" title="Completed"></Tab>
            <Tab eventKey="cancelled" title="Cancelled"></Tab>
          </Tabs>

          <div className="card border-0 shadow-sm">
            <div className="table-responsive">
              <Table hover responsive className="align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ORDER ID</th>
                    <th>DETAILS</th>
                    <th>TOTAL</th>
                    <th>STATUS</th>
                    <th>ASSIGNED</th>
                    <th className="text-end">ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order, index) => (
                    <tr key={index}>
                      <td className="fw-semibold">{order.id}</td>
                      <td>{order.details}</td>
                      <td>{order.total}</td>
                      <td>
                        <Badge bg={order.badge}>{order.status}</Badge>
                      </td>
                      <td>
                        <img
                          src={order.assignedImg}
                          alt="staff"
                          className="rounded-circle"
                          width="40"
                          height="40"
                          style={{ objectFit: "cover" }}
                        />
                      </td>
                      <td className="text-end">
                        <Button
                          variant="link"
                          className="p-0 text-success fw-semibold"
                          style={{ textDecoration: "none" }}
                        >
                          {order.action}
                        </Button>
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

export default OrderAd;
