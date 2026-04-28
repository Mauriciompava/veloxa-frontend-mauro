import React from 'react';

const KPICard = ({ title, value, unit = '', trend = '', positive = true }) => {
  return (
    <div className="kpi-card">
      <div className="kpi-title">{title}</div>
      <div className="kpi-value">
        {value}
        {unit && <span style={{ fontSize: '1.2rem', marginLeft: '0.5rem' }}>{unit}</span>}
      </div>
      {trend && (
        <div className={`kpi-subtitle ${positive ? 'kpi-positive' : 'kpi-negative'}`}>
          {trend}
        </div>
      )}
    </div>
  );
};

export default KPICard;
