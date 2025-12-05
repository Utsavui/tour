import React from "react";

const Details = ({ props, onedet}) => {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(4px)",
        zIndex: 999,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px"
      }}
    >
      <div
        style={{
          width: "70vw",
          maxHeight: "85vh",
          background: "#141414",
          color: "white",
          borderRadius: "16px",
          overflowY: "auto",
          boxShadow: "0 0 25px rgba(0,0,0,0.4)",
          padding: "20px",
          position: "relative"
        }}
      >
        {/* Close Button */}
        <button
          onClick={() => props()}
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            fontSize: "20px",
            background: "transparent",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          ❌
        </button>

        {/* Image */}
        <img
          src={onedet.image}
          alt="place"
          style={{
            width: "100%",
            height: "35vh",
          
            borderRadius: "12px",
            marginBottom: "20px"
          }}
        />

        {/* Content */}
        <div style={{ lineHeight: "1.5" }}>
          <h2 style={{ marginBottom: "10px", fontSize: "28px", fontWeight: "600" }}>
            {onedet.name}
          </h2>

          <p style={{ margin: "6px 0" }}>
            <strong>Description:</strong> {onedet.description}
          </p>

          <p style={{ margin: "6px 0" }}>
            <strong>Rating:</strong> ⭐ {onedet.rating}
          </p>

          <p style={{ margin: "6px 0" }}>
            <strong>Duration:</strong> {onedet.duration}
          </p>

          <p style={{ margin: "6px 0" }}>
            <strong>Price:</strong> ₹{onedet.price}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Details;
