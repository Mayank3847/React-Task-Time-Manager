import React from "react";
import "./ConfirmModal.css";

const ConfirmModal = ({ show, message, onConfirm, onCancel }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <p>{message}</p>
       <div className="modal-buttons">
  <button onClick={onCancel} className="cancel-btn secondary-btn">
    Cancel
  </button>
  <button onClick={onConfirm} className="delete-btn primary-btn">
    Delete
  </button>
</div>
      </div>
    </div>
  );
};

export default ConfirmModal;