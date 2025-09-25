import React from 'react';
import { Search, Bell } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-bottom px-3 py-3">
      <div className="d-flex align-items-center justify-content-end gap-2">
        {/* Search Box */}
        <div style={{ maxWidth: "16rem", width: "80%" }}>
          <div className="position-relative">
            <Search
              className="position-absolute top-50 start-0 translate-middle-y text-secondary"
              style={{ marginLeft: "10px", width: 16, height: 16
                
               }} // 👈 10px margin from start
            />
            <input
              type="text"
              placeholder="Search"
              className="form-control ps-5 pe-3 py-2 border-0"
              style={{
                width: "100%",
                backgroundColor: "#f1f3f5",
                borderRadius: "6px",
              }}
            />
          </div>
        </div>

        {/* Admin Section (Bell + Profile) */}
        <div className="d-flex align-items-center gap-3">
          {/* Notification Bell */}
          <button className="btn position-relative p-2 text-secondary">
            <Bell style={{ width: 20, height: 20 }} />
            <span className="position-absolute top-0 end-0 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
          </button>

          {/* Profile Circle + Name */}
          <div className="d-flex align-items-center gap-2">
            <div
              className="rounded-circle bg-primary d-flex align-items-center justify-content-center"
              style={{ width: 32, height: 32 }}
            >
              <span className="text-white small fw-medium">A</span>
            </div>
            <span className="small fw-medium text-secondary">Admin User</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;


