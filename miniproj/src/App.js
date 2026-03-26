import React, { useState } from "react";
import { createPortal } from "react-dom";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState(null);

  const images = [
    "https://via.placeholder.com/150",
    "https://via.placeholder.com/200",
    "https://via.placeholder.com/250",
  ];

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Mini Projects</h1>

      {/* 🔹 Modal */}
      <button onClick={() => setModalOpen(true)}>Open Modal</button>

      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          style={overlay}
        >
          <div onClick={(e) => e.stopPropagation()} style={box}>
            <h3>Modal Popup</h3>
            <button onClick={() => setModalOpen(false)}>Close</button>
          </div>
        </div>
      )}

      <br /><br />

      {/* 🔹 Tooltip */}
      <div style={{ position: "relative", display: "inline-block" }}>
        <span className="tooltip">Hover me</span>
        <span className="tooltip-text">Tooltip Info</span>
      </div>

      <br /><br />

      {/* 🔹 Confirm Dialog */}
      <button onClick={() => setConfirmOpen(true)}>Delete</button>

      {confirmOpen && (
        <div style={overlay}>
          <div style={box}>
            <p>Are you sure?</p>
            <button onClick={() => { alert("Deleted!"); setConfirmOpen(false); }}>
              Yes
            </button>
            <button onClick={() => setConfirmOpen(false)}>No</button>
          </div>
        </div>
      )}

      <br /><br />

      {/* 🔹 Lightbox */}
      <h3>Image Gallery</h3>
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt=""
          style={{ margin: "10px", cursor: "pointer" }}
          onClick={() => setLightboxImg(img)}
        />
      ))}

      {lightboxImg &&
        createPortal(
          <div style={overlay} onClick={() => setLightboxImg(null)}>
            <img src={lightboxImg} alt="" style={{ maxWidth: "90%" }} />
          </div>,
          document.body
        )}

      {/* 🔹 CSS */}
      <style>
        {`
        .tooltip-text {
          visibility: hidden;
          background: black;
          color: white;
          padding: 5px;
          border-radius: 5px;
          position: absolute;
          bottom: 125%;
          left: 50%;
          transform: translateX(-50%);
        }

        .tooltip:hover + .tooltip-text {
          visibility: visible;
        }
        `}
      </style>
    </div>
  );
}

// 🔹 Reusable Styles
const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const box = {
  background: "#fff",
  padding: "20px",
  borderRadius: "8px",
  width: "300px",
};