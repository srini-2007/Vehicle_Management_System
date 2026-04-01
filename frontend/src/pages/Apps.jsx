import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Grid, Globe, Download, CheckCircle2, Music, ShieldHalf, Zap, HeartPulse, Search } from 'lucide-react';

const appCatalog = [
  { name: 'Spotify Drive', category: 'Music & Audio', icon: Music, color: '#1DB954' },
  { name: 'RoadSafe Pro', category: 'Safety & Nav', icon: ShieldHalf, color: '#ef4444' },
  { name: 'ChargeMate', category: 'EV Utility', icon: Zap, color: '#f59e0b' },
  { name: 'CalmRide AI', category: 'Wellness', icon: HeartPulse, color: '#8b5cf6' }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
};

export default function Apps() {
  const [installed, setInstalled] = useState(['Spotify Drive']);
  const [url, setUrl] = useState('https://www.wikipedia.org');
  const [inputValue, setInputValue] = useState(url);

  const toggleInstall = (appName) => {
    setInstalled((prev) =>
      prev.includes(appName)
        ? prev.filter((name) => name !== appName)
        : [...prev, appName]
    );
  };

  const handleNavigate = (e) => {
    e.preventDefault();
    setUrl(inputValue);
  };

  return (
    <motion.div 
      className="grid"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.section className="panel" variants={itemVariants}>
        <h2><Grid size={24} color="var(--accent)" /> App Ecosystem</h2>
        <div className="card-grid" style={{gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))'}}>
          {appCatalog.map((app) => (
            <div className="card" key={app.name} style={{display: 'flex', flexDirection: 'column', gap: 16}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <div style={{width: 56, height: 56, borderRadius: 16, background: `linear-gradient(135deg, ${app.color} 0%, rgba(0,0,0,0.4) 150%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 20px ${app.color}40`}}>
                  <app.icon size={28} color="#fff" />
                </div>
                <div>
                  <div style={{fontWeight: 600, fontSize: 16}}>{app.name}</div>
                  <div style={{color: 'var(--muted)', fontSize: 13, marginTop: 4}}>{app.category}</div>
                </div>
              </div>
              <button
                className={installed.includes(app.name) ? 'secondary' : 'primary'}
                onClick={() => toggleInstall(app.name)}
                style={{width: '100%', justifyContent: 'center', transition: 'background 0.3s', borderColor: installed.includes(app.name) ? 'var(--success)' : ''}}
              >
                {installed.includes(app.name) ? <><CheckCircle2 size={18} color="var(--success)" /> Installed</> : <><Download size={18} /> Install</>}
              </button>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section className="panel" variants={itemVariants}>
        <h2><Globe size={24} color="var(--accent-2)" /> Web Browser</h2>
        <form onSubmit={handleNavigate} className="actions" style={{marginBottom: 20}}>
          <div style={{display: 'flex', flex: 1, position: 'relative', alignItems: 'center'}}>
            <Search size={18} color="var(--muted)" style={{position: 'absolute', left: 16}} />
            <input
              className="url-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search or enter web address"
              style={{paddingLeft: 44}}
            />
          </div>
          <button type="submit" className="primary" style={{padding: '0 24px'}}>Go</button>
        </form>
        <iframe className="browser" src={url} title="Browser" style={{background: '#fff', borderRadius: 16, border: 'none', width: '100%', height: 480}} sandbox="allow-scripts allow-same-origin"/>
      </motion.section>
    </motion.div>
  );
}
