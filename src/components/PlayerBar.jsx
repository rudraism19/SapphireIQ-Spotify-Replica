import { useEffect } from 'react';
import { Heart, ListMusic, Mic2, MonitorSpeaker, Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Shuffle, Repeat, Maximize2 } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext.jsx';
const timeLabel = (value) => Number.isFinite(value) ? `${Math.floor(value/60)}:${String(Math.floor(value%60)).padStart(2,'0')}` : '0:00';
export default function PlayerBar() {
  const player = usePlayer();
  const { audioRef, currentTrack, isPlaying, currentTime, duration, volume } = player;
  const progress = duration ? currentTime / duration * 100 : 0;
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => player.setCurrentTime(audio.currentTime);
    const onMetadata = () => player.setDuration(audio.duration || 0);
    const onEnded = () => player.next();
    const onPlay = () => player.setIsPlaying(true);
    const onPause = () => player.setIsPlaying(false);
    audio.addEventListener('timeupdate',onTime); audio.addEventListener('loadedmetadata',onMetadata);
    audio.addEventListener('ended',onEnded); audio.addEventListener('play',onPlay); audio.addEventListener('pause',onPause);
    return () => { audio.removeEventListener('timeupdate',onTime); audio.removeEventListener('loadedmetadata',onMetadata); audio.removeEventListener('ended',onEnded); audio.removeEventListener('play',onPlay); audio.removeEventListener('pause',onPause); };
  }, [audioRef, player]);
  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume; },[audioRef,volume]);
  return <footer className="player-bar">
    <audio ref={audioRef} preload="metadata"/>
    <div className="now-playing">{currentTrack ? <><img src={currentTrack.cover} alt=""/><div className="now-track"><b>{currentTrack.title}</b><small>{currentTrack.artist}</small></div><button className="icon-button subtle-heart" aria-label="Like song"><Heart size={17}/></button></> : <><div className="empty-art"><ListMusic size={19}/></div><div className="now-track"><b>Nothing playing</b><small>Choose a track to begin</small></div></>}</div>
    <div className="player-center"><div className="player-controls"><button className="player-utility" aria-label="Shuffle"><Shuffle size={16}/></button><button className="player-control" aria-label="Previous track" onClick={player.previous}><SkipBack size={18} fill="currentColor"/></button><button className="play-toggle" aria-label={isPlaying?'Pause':'Play'} onClick={player.togglePlay}>{isPlaying?<Pause size={19} fill="currentColor"/>:<Play size={19} fill="currentColor"/>}</button><button className="player-control" aria-label="Next track" onClick={player.next}><SkipForward size={18} fill="currentColor"/></button><button className="player-utility" aria-label="Repeat"><Repeat size={16}/></button></div>
    <div className="progress-row"><span>{timeLabel(currentTime)}</span><input aria-label="Playback position" type="range" min="0" max={duration||100} step=".1" value={Math.min(currentTime,duration||0)} style={{'--progress':`${progress}%`}} onChange={e=>player.seek(Number(e.target.value))}/><span>{timeLabel(duration)}</span></div></div>
    <div className="player-extras"><button className="icon-button extra-icon" aria-label="Lyrics"><Mic2 size={17}/></button><button className="icon-button extra-icon" aria-label="Queue"><ListMusic size={17}/></button><button className="icon-button extra-icon" aria-label="Connect"><MonitorSpeaker size={17}/></button><button className="icon-button volume-button" aria-label="Toggle volume" onClick={()=>player.changeVolume(volume>0?0:.78)}>{volume===0?<VolumeX size={17}/>:<Volume2 size={17}/>}</button><input aria-label="Volume" className="volume-range" type="range" min="0" max="1" step=".01" value={volume} style={{'--progress':`${volume*100}%`}} onChange={e=>player.changeVolume(e.target.value)}/><button className="icon-button extra-icon expand-icon" aria-label="Expand player"><Maximize2 size={16}/></button></div>
  </footer>;
}