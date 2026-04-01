import React from 'react';
import { useApp } from '../context/AppContext.jsx';
import { motion } from 'framer-motion';
import { Car, Thermometer, Wind, Fuel, Wrench, CircleGauge, Disc } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
};

export default function Vehicle() {
  const { stats } = useApp();
  const serviceKmLeft = Math.max(0, stats.serviceDueKm - stats.mileageKm);

  return (
    <motion.div 
      className="grid"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.section className="panel" variants={itemVariants}>
        <h2><Disc size={24} color="var(--accent)" /> Tyre Pressure</h2>
        <div className="card-grid">
          <div className="card">
            <div className="card-header"><span className="card-title">Front Left</span></div>
            <div className="card-value">{stats.tyrePressureFL.toFixed(1)} <span>PSI</span></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">Front Right</span></div>
            <div className="card-value">{stats.tyrePressureFR.toFixed(1)} <span>PSI</span></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">Rear Left</span></div>
            <div className="card-value">{stats.tyrePressureRL.toFixed(1)} <span>PSI</span></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">Rear Right</span></div>
            <div className="card-value">{stats.tyrePressureRR.toFixed(1)} <span>PSI</span></div>
          </div>
        </div>
      </motion.section>

      <motion.section className="panel" variants={itemVariants}>
        <h2><Fuel size={24} color="var(--accent)" /> Fuel & Mileage</h2>
        <div className="card-grid">
          <div className="card">
            <div className="card-header"><span className="card-title">Remaining Fuel</span><Fuel size={20} color="var(--success)"/></div>
            <div className="card-value">{stats.fuelLevel.toFixed(0)} <span>%</span></div>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">Total Odometer</span><CircleGauge size={20} color="var(--accent)"/></div>
            <div className="card-value">{stats.mileageKm.toFixed(0)} <span>km</span></div>
          </div>
        </div>
      </motion.section>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24}}>
        <motion.section className="panel" variants={itemVariants}>
          <h2><Wrench size={24} color="var(--warning)" /> Service Reminder</h2>
          <div className="location-card" style={{gridTemplateColumns: '1fr 1fr'}}>
            <div className="loc-item">
              <span className="loc-label">Next Service Date</span>
              <span className="loc-val">{stats.serviceDueDate}</span>
            </div>
            <div className="loc-item">
              <span className="loc-label">Distance Remaining</span>
              <span className="loc-val" style={{color: serviceKmLeft < 1000 ? 'var(--warning)' : 'var(--text)'}}>{serviceKmLeft.toFixed(0)} <span style={{fontSize: 14, color: 'var(--muted)'}}>km</span></span>
            </div>
          </div>
        </motion.section>

        <motion.section className="panel" variants={itemVariants}>
          <h2><Thermometer size={24} color="var(--accent-2)" /> Comfort Analyzer</h2>
          <div className="location-card" style={{gridTemplateColumns: '1fr 1fr 1fr'}}>
            <div className="loc-item">
              <span className="loc-label">Cabin Temp</span>
              <span className="loc-val">{stats.cabinTemperature.toFixed(1)}°</span>
            </div>
            <div className="loc-item">
              <span className="loc-label">Seat Condition</span>
              <span className="loc-val" style={{fontSize: 18, marginTop: 4}}>{stats.seatCondition}</span>
            </div>
            <div className="loc-item">
              <span className="loc-label">Cleanliness</span>
              <span className="loc-val" style={{fontSize: 18, marginTop: 4}}>{stats.cleanliness}</span>
            </div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}
