import React from 'react';
import { useApp } from '../context/AppContext.jsx';
import { motion } from 'framer-motion';
import { Wifi, Bluetooth, MapPin, Radio, Activity, Link as LinkIcon, Lock } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
};

export default function Connectivity() {
  const {
    wifiConnected,
    bluetoothConnected,
    gpsEnabled,
    setWifiConnected,
    setBluetoothConnected,
    setGpsEnabled
  } = useApp();

  return (
    <motion.div 
      className="grid"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.section className="panel" variants={itemVariants}>
        <h2><Radio size={24} color="var(--accent)" /> Connectivity Control</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20}}>
          {/* Wi-Fi Control */}
          <div className="card" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{padding: 12, borderRadius: 12, background: wifiConnected ? 'var(--success-bg)' : 'var(--danger-bg)', color: wifiConnected ? 'var(--success)' : 'var(--danger)'}}>
                <Wifi size={24} />
              </div>
              <div>
                <div style={{fontWeight: 600, fontSize: 16}}>Wi-Fi Network</div>
                <div style={{fontSize: 13, color: 'var(--muted)', marginTop: 4}}>{wifiConnected ? 'Connected to Vehicle-Net' : 'Disconnected'}</div>
              </div>
            </div>
            <label style={{display: 'flex', alignItems: 'center', cursor: 'pointer'}}>
              <input type="checkbox" checked={wifiConnected} onChange={(e) => setWifiConnected(e.target.checked)} style={{width: 20, height: 20, accentColor: 'var(--accent)'}} />
            </label>
          </div>

          {/* Bluetooth Control */}
          <div className="card" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{padding: 12, borderRadius: 12, background: bluetoothConnected ? 'var(--accent-glow)' : 'var(--danger-bg)', color: bluetoothConnected ? 'var(--accent)' : 'var(--danger)'}}>
                <Bluetooth size={24} />
              </div>
              <div>
                <div style={{fontWeight: 600, fontSize: 16}}>Bluetooth Pairing</div>
                <div style={{fontSize: 13, color: 'var(--muted)', marginTop: 4}}>{bluetoothConnected ? "Driver's Phone Connected" : 'Pairing Mode Off'}</div>
              </div>
            </div>
            <label style={{display: 'flex', alignItems: 'center', cursor: 'pointer'}}>
              <input type="checkbox" checked={bluetoothConnected} onChange={(e) => setBluetoothConnected(e.target.checked)} style={{width: 20, height: 20, accentColor: 'var(--accent)'}} />
            </label>
          </div>

          {/* GPS Control */}
          <div className="card" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{padding: 12, borderRadius: 12, background: gpsEnabled ? 'var(--success-bg)' : 'var(--danger-bg)', color: gpsEnabled ? 'var(--success)' : 'var(--danger)'}}>
                <MapPin size={24} />
              </div>
              <div>
                <div style={{fontWeight: 600, fontSize: 16}}>Location Services (GPS)</div>
                <div style={{fontSize: 13, color: 'var(--muted)', marginTop: 4}}>{gpsEnabled ? 'High Accuracy Active' : 'Location Tracking Disabled'}</div>
              </div>
            </div>
            <label style={{display: 'flex', alignItems: 'center', cursor: 'pointer'}}>
              <input type="checkbox" checked={gpsEnabled} onChange={(e) => setGpsEnabled(e.target.checked)} style={{width: 20, height: 20, accentColor: 'var(--accent)'}} />
            </label>
          </div>

        </div>
      </motion.section>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24}}>
        <motion.section className="panel" variants={itemVariants}>
          <h2><Activity size={24} color="var(--success)" /> System Status Overview</h2>
          <div className="status-grid" style={{gap: 16}}>
            <div className={`status-pill ${wifiConnected ? '' : 'warn'}`} style={{fontSize: 14, padding: '12px 20px'}}>
              <Wifi size={16} /> <span>Wi-Fi Status: {wifiConnected ? 'Optimal' : 'Offline'}</span>
            </div>
            <div className={`status-pill ${bluetoothConnected ? '' : 'warn'}`} style={{fontSize: 14, padding: '12px 20px', color: bluetoothConnected ? 'var(--accent)' : '', background: bluetoothConnected ? 'var(--accent-glow)' : ''}}>
              <Bluetooth size={16} /> <span>BT Link: {bluetoothConnected ? 'Stable' : 'Lost'}</span>
            </div>
            <div className={`status-pill ${gpsEnabled ? '' : 'warn'}`} style={{fontSize: 14, padding: '12px 20px'}}>
              <MapPin size={16} /> <span>GPS Triangulation: {gpsEnabled ? 'Locked' : 'Disabled'}</span>
            </div>
          </div>
        </motion.section>

        <motion.section className="panel" variants={itemVariants}>
          <h2><Lock size={24} color="var(--muted)" /> Network Security</h2>
          <div className="location-card" style={{alignItems: 'center', gridTemplateColumns: '1fr 1fr'}}>
            <div className="loc-item">
              <span className="loc-label">Firewall</span>
              <span className="loc-val" style={{color: 'var(--success)', fontSize: 18}}>Active Protection</span>
            </div>
            <div className="loc-item">
              <span className="loc-label">Encryption</span>
              <span className="loc-val" style={{fontSize: 18}}>AES-256</span>
            </div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}
