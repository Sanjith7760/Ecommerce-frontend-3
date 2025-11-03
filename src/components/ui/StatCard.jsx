// src/components/ui/StatCard.jsx

import React from 'react';
import { Card } from 'react-bootstrap';

/**
 * A reusable card for displaying a single statistic.
 * @param {object} props
 * @param {string} props.title - The title of the stat (e.g., "Total Orders")
 * @param {string|number} props.value - The value of the stat (e.g., 12)
 * @param {string} props.icon - A Bootstrap icon class (e.g., "bi-box-seam")
 * @param {string} [props.colorClass] - A Bootstrap text color class (e.g., "text-primary")
 */
const StatCard = ({ title, value, icon, colorClass = 'text-primary' }) => {
  return (
    <Card className="shadow-sm border-0 h-100">
      <Card.Body>
        <div className="d-flex align-items-center">
          <div className={`fs-1 ${colorClass} me-3`}>
            <i className={`bi ${icon}`}></i>
          </div>
          <div>
            <div className="fs-3 fw-bold">{value}</div>
            <div className="text-muted">{title}</div>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default StatCard;