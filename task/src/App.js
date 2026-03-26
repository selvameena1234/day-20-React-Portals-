import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [showNested, setShowNested] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [showSecondPortal, setShowSecondPortal] = useState(false);
  const modalRef = useRef();

  // 🔹 Click Outside Detection
  useEffect(() => {
    function handleClick(e) {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setShowModal(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // 🔹 Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Portals Demo</h1>

      {/* 2. Basic Portal */}
      <button onClick={() => alert("Check DOM!")}>
        Basic Portal Example
      </button>

      {/* 3. Portal Modal */}
      <button onClick={() => setShowModal(true)}>Open Modal</button>

      {/* 9. Multiple Portals */}
      <button onClick={() => setShowSecondPortal(true)}>
        Open Second Portal
      </button>

      {/* 10. Tooltip Portal */}
      <div
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        style={{ marginTop: "20px" }}
      >
        Hover me (Tooltip)
      </div>

      {/* 5. Event Bubbling */}
      <div
        onClick={() => alert("Parent Clicked")}
        style={{ marginTop: "20px", padding: "10px", background: "#eee" }}
      >
        Click inside portal → bubbles here
      </div>

      {/* 🔹 MAIN MODAL PORTAL */}
      {showModal &&
        createPortal(
          <div style={overlay}>
            <div
              ref={modalRef}
              style={modal}
              onClick={() => alert("Portal Clicked")}
            >
              <h3>Portal Modal</h3>

              {/* 8. Form inside Portal */}
              <form onSubmit={handleSubmit}>
                <input placeholder="Enter name" />
                <button type="submit">Submit</button>
              </form>

              {/* 7. Nested Portal */}
              <button onClick={() => setShowNested(true)}>
                Open Nested Portal
              </button>

              {/* 12. Access DOM Node */}
              <button onClick={() => alert(modalRef.current)}>
                Show Ref
              </button>

              <button onClick={() => setShowModal(false)}>Close</button>
            </div>

            {/* Nested Portal */}
            {showNested &&
              createPortal(
                <div style={nested}>
                  <p>Nested Portal</p>
                  <button onClick={() => setShowNested(false)}>
                    Close Nested
                  </button>
                </div>,
                document.body
              )}
          </div>,
          document.body
        )}

      {/* Second Portal */}
      {showSecondPortal &&
        createPortal(
          <div style={secondPortal}>
            <p>Second Portal</p>
            <button onClick={() => setShowSecondPortal(false)}>
              Close
            </button>
          </div>,
          document.body
        )}

      {/* Tooltip Portal */}
      {showTooltip &&
        createPortal(
          <div style={tooltip}>Tooltip using Portal</div>,
          document.body
        )}

      {/* 11. Animation */}
      <style>
        {`
        div {
          transition: all 0.3s ease;
        }
      `}
      </style>
    </div>
  );
}

// 🔹 Styles
const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modal = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  width: "300px",
};

const nested = {
  position: "fixed",
  top: "20%",
  left: "40%",
  background: "yellow",
  padding: "10px",
};

const secondPortal = {
  position: "fixed",
  bottom: "20px",
  right: "20px",
  background: "lightblue",
  padding: "15px",
};

const tooltip = {
  position: "fixed",
  top: "100px",
  left: "200px",
  background: "black",
  color: "#fff",
  padding: "5px",
  borderRadius: "5px",
};