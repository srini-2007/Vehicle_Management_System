import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Wifi, Bluetooth, MapPin, Moon, ShieldCheck, Clock } from 'lucide-react';

export default function TopBar() {
  const { wifiConnected, bluetoothConnected, gpsEnabled } = useApp();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="chip"><Moon size={16} /> Dark Mode</div>
        <div className="chip"><ShieldCheck size={16} color="var(--success)" /> Drive Assist</div>
      </div>
      <div className="topbar-right">
        <div className={`signal ${wifiConnected ? 'on' : 'off'}`}><Wifi size={16} /> Wi-Fi</div>
        <div className={`signal ${bluetoothConnected ? 'on' : 'off'}`}><Bluetooth size={16} /> BT</div>
        <div className={`signal ${gpsEnabled ? 'on' : 'off'}`}><MapPin size={16} /> GPS</div>
        <div className="clock">
          <Clock size={18} style={{marginRight: 8, display: 'inline-block', verticalAlign: 'middle', color: 'var(--accent)'}} /> 
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>
      </div>
    </header>
  );
}
