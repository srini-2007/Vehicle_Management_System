import React from 'react';
import { useApp } from '../context/AppContext.jsx';
import StatsCard from '../components/StatsCard.jsx';
import { motion } from 'framer-motion';
import { Fuel, Activity, Thermometer, ShieldCheck, Zap, ActivitySquare, MapPin } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
};

export default function Dashboard() {
  const { stats, triggerImpact, location } = useApp();

  return (
    <motion.div 
      className="grid"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.section className="panel" variants={itemVariants}>
        <h2><ActivitySquare size={24} color="var(--accent)" /> Vehicle Overview</h2>
        <div className="card-grid">
          <StatsCard title="Fuel Range" value={stats.fuelLevel.toFixed(0)} unit="%" trend="Stable" icon={Fuel} />
          <StatsCard title="Est. Mileage" value={stats.mileageKm.toFixed(0)} unit="km" trend="Good" icon={Activity} />
          <StatsCard title="Cabin Temp" value={stats.cabinTemperature.toFixed(1)} unit="°C" icon={Thermometer} />
          <StatsCard title="System Health" value={stats.cleanliness} icon={ShieldCheck} />
        </div>
      </motion.section>

      <motion.section className="panel" variants={itemVariants}>
        <h2><MapPin size={24} color="var(--accent)" /> Live Telemetry</h2>
        <div className="location-card">
          <div className="loc-item">
            <span className="loc-label">Latitude</span>
            <span className="loc-val">{location.lat.toFixed(4)}</span>
          </div>
          <div className="loc-item">
            <span className="loc-label">Longitude</span>
            <span className="loc-val">{location.lng.toFixed(4)}</span>
          </div>
          <div className="loc-item">
            <span className="loc-label">Speed</span>
            <span className="loc-val">{location.speed.toFixed(1)} <span style={{fontSize: 14, color: 'var(--muted)'}}>km/h</span></span>
          </div>
        </div>
      </motion.section>

      <motion.section className="panel" variants={itemVariants}>
        <h2><Zap size={24} color="var(--accent)" /> Quick Actions</h2>
        <div className="actions">
          <button className="danger" onClick={triggerImpact}>
            Simulate Minor Impact
          </button>
          <button className="primary">
            Run Full Diagnostics
          </button>
          <button className="secondary">
            Climate Control
          </button>
          <button className="secondary">
            Unlock Doors
          </button>
        </div>
      </motion.section>
    </motion.div>
  );
}
