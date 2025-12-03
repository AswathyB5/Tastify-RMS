import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Aside from "../components/Aside";
import { Link } from "react-router-dom";


const MenuAd = () => {
  return (
    <div className="d-flex min-vh-100">
      <Aside />
      <main className="col-md-9 col-lg-10 ms-sm-auto px-md-4 p-4 overflow-auto">
        <div className="container-fluid">
          <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
            <div>
              <h1 className="display-6 fw-bold mb-1">Menu Management</h1>
              <p className="text-muted">
                Add, edit, and manage all the dishes on your menu.
              </p>
            </div>
            <Link to="/add-dish">
              <button className="btn btn-primary">
                <span className="material-symbols-outlined me-2">add</span>
                Add New Dish
              </button>
            </Link>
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
                  placeholder="Search by dish name..."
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
                Appetizers
              </button>
              <button className="btn btn-sm btn-outline-secondary">
                Main Course
              </button>
              <button className="btn btn-sm btn-outline-secondary">
                Desserts
              </button>
            </div>
          </div>

          <div className="btn-group mb-4" role="group">
            <input
              type="radio"
              className="btn-check"
              name="availability-filter"
              id="all"
              autoComplete="off"
              defaultChecked
            />
            <label className="btn btn-outline-secondary" htmlFor="all">
              All
            </label>

            <input
              type="radio"
              className="btn-check"
              name="availability-filter"
              id="available"
              autoComplete="off"
            />
            <label className="btn btn-outline-secondary" htmlFor="available">
              Available
            </label>

            <input
              type="radio"
              className="btn-check"
              name="availability-filter"
              id="unavailable"
              autoComplete="off"
            />
            <label className="btn btn-outline-secondary" htmlFor="unavailable">
              Unavailable
            </label>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th scope="col">Image</th>
                    <th scope="col">Dish Name</th>
                    <th scope="col">Category</th>
                    <th scope="col">Price</th>
                    <th scope="col">Availability</th>
                    <th scope="col" className="text-end">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div
                        className="rounded"
                        style={{
                          width: "48px",
                          height: "48px",
                          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBiVEL7W7aj510IEk5zF_tl_wYEhb4Rqckkg4cKt1gEDaUBcZFZS7cPsdzBgCRBGOEwsmEDBqMAJsw4cr4FdqqfJnKcmpG-jeYa-our5eiRKES5Et8vzBeYdtFGY-SHmNgmJcVrgr9Pme10-uW_A7IWD29Q5YiZWOJGF4BAYvau2pjuCM-nBsO62JWr2gQ8fNdDBRVDceOV90fp0DArs4O_qM5JiwcveS4JeCMKl_sAYjyX3r7hzr8DvW_Pp8G7Cv_h2oDO3GaHlhc')`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      ></div>
                    </td>
                    <td className="fw-medium">Spaghetti Carbonara</td>
                    <td>Main Course</td>
                    <td>₹15.99</td>
                    <td>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          defaultChecked
                          style={{ width: "2.5rem", height: "1.25rem" }}
                        />
                      </div>
                    </td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          style={{ textDecoration: "none" }}
                        >
                          <span className="material-symbols-outlined">
                            edit
                          </span>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          style={{ textDecoration: "none" }}
                        >
                          <span className="material-symbols-outlined">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <div
                        className="rounded"
                        style={{
                          width: "48px",
                          height: "48px",
                          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCEvIOWKpcpKkYXE5LcPy9iTYLUs26tTmcDf4PhisSLlAHHkmEyp52IWF8NUR9jiZcix4VfwE4D_C9V5OXF-RWd_BOl1mU-mGsFQzee3EnS5JC0xI_WQKKkgdCw63xHDn5akZsSQhDrYEHplLXuSeSe1_YYePJAi-eWCOKy4hWLGjPcV2EupF5Zy-ZJs7jjqMmVnwP007FO5t99C_vSqTGJyMwryKLJ5Fr64gNv3ha84Rwa5SaDk7RFsoR53Hlgsf4V_uOiUpGf24E')`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      ></div>
                    </td>
                    <td className="fw-medium">Caesar Salad</td>
                    <td>Appetizers</td>
                    <td>₹12.50</td>
                    <td>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          defaultChecked
                          style={{ width: "2.5rem", height: "1.25rem" }}
                        />
                      </div>
                    </td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          style={{ textDecoration: "none" }}
                        >
                          <span className="material-symbols-outlined">
                            edit
                          </span>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          style={{ textDecoration: "none" }}
                        >
                          <span className="material-symbols-outlined">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <div
                        className="rounded"
                        style={{
                          width: "48px",
                          height: "48px",
                          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCYb3-P4Wfb_dTe2IQNjhspLT4Hvemyq2QRWVwz8HbhqVnBrD8DcJQW_mlBW6Yx_gW6mPvMfXR8VjL8lom1RztwpWUG--fHgoiXAgQsGhO0qWBtlKqCgfs_KCJ6dCy73UkVJMCde-PO_vMSqbIN_R5iNhRpOmu3V5JbjivL2R561dpiZne1V5WqXn2pQ8sfgtXOcjJV_0fWK2BAjRHNCgNgffUsuZ3WZ9EwS83WNjFFlSCmAweQ5wXFE4HlJnTrFkhyBbFcjmG-UTs')`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      ></div>
                    </td>
                    <td className="fw-medium">Chocolate Lava Cake</td>
                    <td>Desserts</td>
                    <td>₹8.00</td>
                    <td>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          style={{ width: "2.5rem", height: "1.25rem" }}
                        />
                      </div>
                    </td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          style={{ textDecoration: "none" }}
                        >
                          <span className="material-symbols-outlined">
                            edit
                          </span>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          style={{ textDecoration: "none" }}
                        >
                          <span className="material-symbols-outlined">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <div
                        className="rounded"
                        style={{
                          width: "48px",
                          height: "48px",
                          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAdU_eDAJnv5SIfD5FlzUkqG5R6P6oX6Q9IxRXdl1OK35YhO5sct5amw2IY_TM6LfnooHA6Daw1aKc8a4PPvXlxSuMvF5q2ji5xcus7Q8IS4qd4_NbUUh-2MSRNl19ekzQ0D1uZMRIy83X3VDSujWyon_VsH37jnj7fwyVXOZeBvisE8vgcTejxJrTXUZDC6fSIqq6Ju8U17O3XOfLgUVvJPR5k-B8_c0OeZHqb8_GxiKcKAdAXbH6DI9L1nequAczCjtm_Iw6U-gs')`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      ></div>
                    </td>
                    <td className="fw-medium">Margherita Pizza</td>
                    <td>Main Course</td>
                    <td>₹18.00</td>
                    <td>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          defaultChecked
                          style={{ width: "2.5rem", height: "1.25rem" }}
                        />
                      </div>
                    </td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          style={{ textDecoration: "none" }}
                        >
                          <span className="material-symbols-outlined">
                            edit
                          </span>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          style={{ textDecoration: "none" }}
                        >
                          <span className="material-symbols-outlined">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MenuAd;
