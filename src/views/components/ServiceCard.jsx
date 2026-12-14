
import { createElement, isValidElement } from 'react';

function ServiceCard({ icon, title, description, onClick }) {
  const iconDisplay = isValidElement(icon)
    ? icon
    : icon
      ? createElement(icon, { size: 34, strokeWidth: 1.4 })
      : null;

  return (
    <div className="col-md-4 col-lg-3">
      <div
        className="service-card text-center h-100"
        onClick={onClick}
        style={{ cursor: 'pointer' }}
      >
        <div className="service-icon">
          {iconDisplay}
        </div>

        <h5>{title}</h5>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default ServiceCard;
