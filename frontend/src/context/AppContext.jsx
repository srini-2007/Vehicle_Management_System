import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api/axios.js';
import { useNotifications } from './NotificationContext.jsx';
import { getRandomStats } from '../utils/simulators.js';

const AppContext = createContext();

export function AppProvider({ children }) {
  const { pushNotification } = useNotifications();
  const [vehicleId] = useState(1);
  const [stats, setStats] = useState(getRandomStats());
  const [wifiConnected, setWifiConnected] = useState(true);
  const [bluetoothConnected, setBluetoothConnected] = useState(true);
  const [gpsEnabled, setGpsEnabled] = useState(true);
  const [location, setLocation] = useState({ lat: 12.9716, lng: 77.5946, speed: 45 });

  const [crashStage, setCrashStage] = useState(null);
  const [crashCountdown, setCrashCountdown] = useState(null);
  const [crashActive, setCrashActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextStats = getRandomStats();
      setStats(nextStats);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!gpsEnabled || !navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          speed: (pos.coords.speed || 0) * 3.6
        });
      },
      () => {},
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [gpsEnabled]);

  useEffect(() => {
    if (!location || !gpsEnabled) return;
    api.post('/locations', {
      vehicleId,
      latitude: location.lat,
      longitude: location.lng,
      speedKph: Number(location.speed || 0)
    }).catch(() => {});
  }, [location, gpsEnabled, vehicleId]);

  const triggerImpact = () => {
    if (crashActive) return;
    setCrashActive(true);
    setCrashStage('WARNING');
    setCrashCountdown(10);
    pushNotification('Minor impact detected. Awaiting response...', 'warning');
  };

  useEffect(() => {
    if (!crashActive || crashCountdown === null) return;
    if (crashCountdown <= 0) {
      if (crashStage === 'WARNING') {
        setCrashStage('SMALL_CRASH');
        setCrashCountdown(30);
        pushNotification('No response detected. Escalating to Small Crash.', 'danger');
      } else if (crashStage === 'SMALL_CRASH') {
        setCrashStage('SEVERE_CRASH');
        setCrashCountdown(60);
        pushNotification('Severe crash risk. Sending emergency alerts soon.', 'danger');
      } else if (crashStage === 'SEVERE_CRASH') {
        sendEmergencyAlert();
        setCrashActive(false);
        setCrashCountdown(null);
      }
      return;
    }

    const timer = setTimeout(() => {
      setCrashCountdown((prev) => (prev !== null ? prev - 1 : prev));
    }, 1000);

    return () => clearTimeout(timer);
  }, [crashActive, crashCountdown, crashStage]);

  const cancelCrashAlert = () => {
    setCrashActive(false);
    setCrashStage(null);
    setCrashCountdown(null);
    pushNotification("Glad you're safe. Alert canceled.", 'success');
  };

  const sendEmergencyAlert = async () => {
    pushNotification('Sending emergency alert with GPS location...', 'danger');
    try {
      await api.post('/alerts', {
        vehicleId,
        stage: 'SEVERE_CRASH',
        status: 'ACTIVE',
        message: `Automatic alert at ${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`
      });
    } catch (err) {
      pushNotification('Failed to send alert. Check backend connection.', 'danger');
    }
  };

  const value = useMemo(() => ({
    vehicleId,
    stats,
    wifiConnected,
    bluetoothConnected,
    gpsEnabled,
    location,
    setWifiConnected,
    setBluetoothConnected,
    setGpsEnabled,
    triggerImpact,
    crashStage,
    crashCountdown,
    crashActive,
    cancelCrashAlert
  }), [vehicleId, stats, wifiConnected, bluetoothConnected, gpsEnabled, location, crashStage, crashCountdown, crashActive]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
