// MoviePlayer.jsx
import React, { useRef, useState, useEffect } from "react";
import './MoviePlayer.css';

const MoviePlayer = ({ src, poster }) => {
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [volume, setVolume] = useState(1);
    const [muted, setMuted] = useState(false);
    const [showControls, setShowControls] = useState(true);

    // تحديث progress
    const handleTimeUpdate = () => {
        const current = videoRef.current.currentTime;
        const duration = videoRef.current.duration;
        setProgress((current / duration) * 100);
    };

    const handlePlayPause = () => {
        if (videoRef.current.paused) {
            videoRef.current.play();
            setIsPlaying(true);
        } else {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    };

    const handleFullScreen = () => {
        if (videoRef.current.requestFullscreen) {
            videoRef.current.requestFullscreen();
        } else if (videoRef.current.webkitRequestFullscreen) { 
            videoRef.current.webkitRequestFullscreen();
        } else if (videoRef.current.msRequestFullscreen) { 
            videoRef.current.msRequestFullscreen();
        }
    };

    const handleProgressChange = (e) => {
        const duration = videoRef.current.duration;
        const newTime = (e.target.value / 100) * duration;
        videoRef.current.currentTime = newTime;
        setProgress(e.target.value);
    };

    const handleVolumeChange = (e) => {
        const vol = e.target.value;
        videoRef.current.volume = vol;
        setVolume(vol);
        setMuted(vol === "0");
    };

    const toggleMute = () => {
        videoRef.current.muted = !muted;
        setMuted(!muted);
    };

    // Auto-hide controls بعد 3 ثواني
    useEffect(() => {
        let timeout;
        const handleMouseMove = () => {
            setShowControls(true);
            clearTimeout(timeout);
            timeout = setTimeout(() => setShowControls(false), 3000);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            clearTimeout(timeout);
        };
    }, []);

    return (
        <div className="movie-player">
            <video 
                ref={videoRef} 
                src={src} 
                poster={poster} 
                onTimeUpdate={handleTimeUpdate} 
                preload="metadata"
            />
            <div className={`controls ${showControls ? 'show' : 'hide'}`}>
                <button onClick={handlePlayPause}>{isPlaying ? "⏸ Pause" : "▶️ Play"}</button>
                <input 
                    type="range" 
                    min="0" max="100" 
                    value={progress} 
                    onChange={handleProgressChange} 
                />
                <button onClick={toggleMute}>{muted ? "🔇" : "🔊"}</button>
                <input 
                    type="range" 
                    min="0" max="1" 
                    step="0.01" 
                    value={volume} 
                    onChange={handleVolumeChange} 
                />
                <button onClick={handleFullScreen}>⛶ Full Screen</button>
            </div>
        </div>
    );
};

export default MoviePlayer;