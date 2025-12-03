import React from "react";
import { Link } from "react-router-dom";

const Aside = () => {
  return (
    <aside
      className="bg-white border-end p-4"
      style={{ width: "260px", minHeight: "100vh" }}
    >
      <div className="d-flex flex-column h-100">

        <div className="d-flex align-items-center gap-3 mb-4">
          <div
            className="rounded-circle"
            style={{
              width: "40px",
              height: "40px",
              backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuD9QhqCM__PxrIrB7G6ETQgs1psp9RZSRtm1nx2Se6Oxqi1berDW_yKTTDVfZ6-ZcYDkNwaRgDT8jT0_pvKZOEo2ynvMzC4hlhfw_rvayo53ArdbRa-SAe08-NEee79TIoP4esnOT73P2UeZxF8tq3Nqkoz3bSrk4yrWJlGSH7-4dvzeXFlWPMuQz1Wb9VZim1XblK2PgvJ9ApLukkGS3vzh6Fn-uYpl7-yfHmYQAbE-UE0aPb5H7P8ZgdlUaklP03Qm7upSFRD6Vw")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          ></div>

          <div>
            <h1 className="h5 mb-0">Admin</h1>
            <p className="text-muted small">DineFlow</p>
          </div>
        </div>

        <nav>
          <ul className="nav flex-column">
            <li className="nav-item">
              <a
                className="nav-link d-flex align-items-center gap-3 text-dark"
                href="#"
              >
                <span className="material-symbols-outlined">Dashboard</span>
              </a>
            </li>

            <li className="nav-item">
              <Link
                to="/admin"
                className="nav-link d-flex align-items-center gap-3 text-dark"
              >
                Menu
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/order"
                className="nav-link d-flex align-items-center gap-3 text-dark"
              >
                Orders
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/reserve"
                className="nav-link d-flex align-items-center gap-3 text-dark"
              >
                Reservations
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/staff"
                className="nav-link d-flex align-items-center gap-3 text-dark"
              >
                Staffs
              </Link>
            </li>
          </ul>
        </nav>

        {/* Footer */}
        <div className="mt-auto">
          <ul className="nav flex-column">
            <li className="nav-item">
              <a
                className="nav-link d-flex align-items-center gap-3 text-dark"
                href="#"
              >
                <span className="material-symbols-outlined">settings</span>
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link d-flex align-items-center gap-3 text-dark"
                href="#"
              >
                <span className="material-symbols-outlined">Help</span>
              </a>
            </li>
          </ul>

          <button className="btn btn-secondary w-100 mt-3">Sign Out</button>
        </div>
      </div>
    </aside>
  );
};

export default Aside;
