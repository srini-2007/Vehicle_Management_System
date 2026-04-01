import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext.jsx';

function playAlarm() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
  gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  oscillator.start();
  setTimeout(() => {
    oscillator.stop();
    audioContext.close();
  }, 1000);
}

export default function CrashAlertModal() {
  const { crashActive, crashStage, crashCountdown, cancelCrashAlert } = useApp();

  useEffect(() => {
    if (crashActive) {
      playAlarm();
      const interval = setInterval(playAlarm, 3000);
      return () => clearInterval(interval);
    }
  }, [crashActive]);

  if (!crashActive) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Crash Detection</h2>
        <p className="modal-stage">Stage: {crashStage}</p>
        <p className="modal-count">Respond within {crashCountdown}s</p>
        <button className="primary" onClick={cancelCrashAlert}>I'm Safe</button>
      </div>
    </div>
  );
}
