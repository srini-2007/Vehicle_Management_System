import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, FastForward, Rewind, Music, FileVideo, Music3 } from 'lucide-react';

const demoTracks = [
  { title: 'Cyberpunk Drive (Synthwave)', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { title: 'Night City Vibes', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { title: 'Sunset Highway', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { title: 'Neon Reflections', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
};

export default function Media() {
  const audioRef = useRef(null);
  const videoRef = useRef(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.6);
  const [isPlaying, setIsPlaying] = useState(false);
  const [localMedia, setLocalMedia] = useState(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const setTrack = (index) => {
    setTrackIndex(index);
    setTimeout(() => {
      audioRef.current?.play();
      setIsPlaying(true);
    }, 0);
  };

  const nextTrack = () => setTrack((trackIndex + 1) % demoTracks.length);
  const prevTrack = () => setTrack((trackIndex - 1 + demoTracks.length) % demoTracks.length);

  return (
    <motion.div 
      className="grid"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div style={{display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: 24}}>
        <motion.section className="panel" variants={itemVariants} style={{display: 'flex', flexDirection: 'column'}}>
          <h2><Music size={24} color="var(--accent)" /> Music Player</h2>
          <div style={{flex: 1, background: 'var(--panel-light)', borderRadius: 16, padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginBottom: 24, border: '1px solid var(--panel-border)'}}>
            <div style={{width: 140, height: 140, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--accent-2))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px var(--accent-glow)', animation: isPlaying ? 'spin 10s linear infinite' : 'none'}}>
               <Music3 size={64} color="#030712" />
            </div>
            <div style={{marginTop: 32, textAlign: 'center'}}>
              <h3 style={{margin: '0 0 8px 0', fontSize: 20}}>{demoTracks[trackIndex].title}</h3>
              <p style={{margin: 0, color: 'var(--muted)', fontSize: 14}}>In-Vehicle Audio System</p>
            </div>
          </div>
          <audio ref={audioRef} src={demoTracks[trackIndex].src} onEnded={nextTrack} />
          
          <div className="actions" style={{justifyContent: 'center', marginBottom: 24}}>
            <button className="secondary" onClick={prevTrack} style={{padding: 12, borderRadius: 50}}><Rewind size={20} /></button>
            <button className="primary" onClick={togglePlay} style={{padding: 16, borderRadius: 50, width: 56, height: 56, justifyContent: 'center'}}>
              {isPlaying ? <Pause size={24} /> : <Play size={24} style={{marginLeft: 4}} />}
            </button>
            <button className="secondary" onClick={nextTrack} style={{padding: 12, borderRadius: 50}}><FastForward size={20} /></button>
          </div>

          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <Volume2 size={20} color="var(--muted)" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              style={{flex: 1, accentColor: 'var(--accent)', cursor: 'pointer'}}
              onChange={(e) => {
                const value = Number(e.target.value);
                setVolume(value);
                if (audioRef.current) audioRef.current.volume = value;
              }}
            />
          </div>
        </motion.section>

        <div style={{display: 'grid', gap: 24}}>
          <motion.section className="panel" variants={itemVariants}>
            <h2><Music3 size={24} color="var(--accent-2)" /> Playlist</h2>
            <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
              {demoTracks.map((track, index) => (
                <div
                  key={track.title}
                  onClick={() => setTrack(index)}
                  style={{
                    padding: '16px 20px',
                    borderRadius: 12,
                    display: 'flex', alignItems: 'center', gap: 16,
                    cursor: 'pointer',
                    background: index === trackIndex ? 'var(--panel-light)' : 'transparent',
                    border: index === trackIndex ? '1px solid var(--accent-glow)' : '1px solid transparent',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{width: 32, color: index === trackIndex ? 'var(--accent)' : 'var(--muted)'}}>
                    {index === trackIndex && isPlaying ? <Activity size={20} /> : `${index + 1}`}
                  </div>
                  <div style={{flex: 1, fontWeight: index === trackIndex ? 600 : 400, color: index === trackIndex ? '#fff' : 'var(--text)'}}>
                    {track.title}
                  </div>
                  <div style={{color: 'var(--muted)', fontSize: 13}}>4:1{index}</div>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section className="panel" variants={itemVariants}>
            <h2><FileVideo size={24} color="var(--warning)" /> Cinema Display</h2>
            {localMedia ? (
              <video className="media" controls src={localMedia} />
            ) : (
              <div className="browser" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--panel-light)', border: '2px dashed var(--panel-border)', height: 240}}>
                <FileVideo size={48} color="var(--muted)" style={{marginBottom: 16}} />
                <div style={{color: 'var(--muted)'}}>Select a media file or use the integrated Drive Theater</div>
                <input type="file" accept="audio/*,video/*" onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) setLocalMedia(URL.createObjectURL(file));
                }} style={{marginTop: 16}} />
              </div>
            )}
          </motion.section>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}} />
    </motion.div>
  );
}
