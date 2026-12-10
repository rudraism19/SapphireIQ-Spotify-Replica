import { useMemo, useState } from 'react';
import { Search, Play, Sparkles, Clock3, ArrowRight, Music2, Heart, X } from 'lucide-react';
import { PlayerProvider, usePlayer } from './context/PlayerContext.jsx';
import { playlists, tracks } from './data/tracks.js';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import PlayerBar from './components/PlayerBar.jsx';

function TrackRow({ track, index, list }) {
  const { currentTrack, isPlaying, playTrack } = usePlayer();
  const selected = currentTrack?.id === track.id;
  return <button className={`track-row ${selected ? 'selected' : ''}`} onClick={() => selected ? null : playTrack(track, list)} onDoubleClick={() => playTrack(track, list)}>
    <span className="track-index">{selected && isPlaying ? <span className="playing-bars"><i/><i/><i/></span> : String(index + 1).padStart(2,'0')}</span>
    <img className="track-thumb" src={track.cover} alt="" />
    <span className="track-main"><b>{track.title}</b><small>{track.artist}</small></span>
    <span className="track-album">{track.album}</span><span className="track-mood">{track.mood}</span><span className="track-time">{track.duration}</span>
  </button>;
}
function PlaylistCard({ playlist, onSelect }) {
  const { playTrack } = usePlayer();
  const firstTrack = tracks.find((track) => playlist.trackIds.includes(track.id));
  return <article className="playlist-card">
    <div className="playlist-art"><img src={playlist.cover} alt="" /><button className="card-play" aria-label={`Play ${playlist.title}`} onClick={() => playTrack(firstTrack, tracks.filter((track) => playlist.trackIds.includes(track.id)))}><Play size={20} fill="currentColor"/></button></div>
    <div className="playlist-meta"><b>{playlist.title}</b><small>{playlist.description}</small></div>
    <button className="card-hit" aria-label={`Open ${playlist.title}`} onClick={() => onSelect(playlist)}/>
  </article>;
}
function HomeView({ onPlaylist }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All','Music','Focus','Chill'];
  const visible = activeFilter === 'All' || activeFilter === 'Music' ? tracks : tracks.filter((track) => track.mood.toLowerCase() === activeFilter.toLowerCase());
  return <div className="page-content">
    <section className="welcome-banner"><div className="welcome-copy"><span className="eyebrow"><Sparkles size={13}/> YOUR SOUND, YOUR SPACE</span><h1>Find your<br/><em>frequency.</em></h1><p>A good day has a soundtrack. Start with yours.</p><button className="primary-button" onClick={() => document.getElementById('made-for-you')?.scrollIntoView({behavior:'smooth'})}>Explore music <ArrowRight size={16}/></button></div><div className="banner-orb orb-a"/><div className="banner-orb orb-b"/><div className="banner-art"><div className="vinyl"><div className="vinyl-label"/></div><span className="banner-tag">NOW IN ROTATION</span></div><div className="banner-grain"/></section>
    <section className="content-section" id="made-for-you"><div className="section-heading"><div><span className="section-kicker">CURATED FOR YOUR DAY</span><h2>Made for the moment</h2></div><button className="text-link">View all <ArrowRight size={15}/></button></div>
      <div className="filter-row">{filters.map((filter) => <button key={filter} className={`filter-chip ${activeFilter === filter ? 'active' : ''}`} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div>
      <div className="track-grid">{playlists.map((playlist) => <PlaylistCard key={playlist.id} playlist={playlist} onSelect={onPlaylist}/>)}</div>
    </section>
    <section className="content-section tracks-section"><div className="section-heading"><div><span className="section-kicker">A LITTLE SOMETHING FOR YOU</span><h2>Popular right now</h2></div><button className="text-link">See queue <ArrowRight size={15}/></button></div>
      <div className="track-table"><div className="track-header"><span>#</span><span>TRACK</span><span>ALBUM</span><span>MOOD</span><span><Clock3 size={15}/></span></div>{visible.map((track,index) => <TrackRow key={track.id} track={track} index={index} list={visible}/>)}</div>
    </section>
  </div>;
}
function SearchView() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => tracks.filter((track) => `${track.title} ${track.artist} ${track.album} ${track.mood}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <div className="page-content inner-page"><span className="section-kicker">DISCOVER SOMETHING NEW</span><h1 className="page-title">Search</h1><label className="search-field"><Search size={19}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Songs, artists, albums, moods..." autoFocus/>{query && <button className="icon-button" onClick={() => setQuery('')}><X size={17}/></button>}</label>
    {!query ? <div className="search-empty"><div className="search-orbit"><Search size={27}/></div><h2>Follow the sound.</h2><p>Search the collection by song, artist, album, or mood.</p></div> : <section className="content-section"><div className="section-heading"><h2>{results.length} results</h2></div><div className="track-table"><div className="track-header"><span>#</span><span>TRACK</span><span>ALBUM</span><span>MOOD</span><span><Clock3 size={15}/></span></div>{results.map((track,index) => <TrackRow key={track.id} track={track} index={index} list={results}/>)}</div>{!results.length && <p className="no-results">No matches yet. Try another search.</p>}</section>}
  </div>;
}
function PlaylistView({ playlist, onBack }) {
  const { playTrack } = usePlayer();
  const list = tracks.filter((track) => playlist.trackIds.includes(track.id));
  return <div className="page-content inner-page"><button className="back-link" onClick={onBack}>← Back to discover</button><div className="playlist-hero"><img src={playlist.cover} alt=""/><div><span className="section-kicker">CURATED PLAYLIST</span><h1>{playlist.title}</h1><p>{playlist.description}</p><small>{list.length} tracks · SapphireIQ selection</small><button className="primary-button" onClick={() => playTrack(list[0], list)}><Play size={16} fill="currentColor"/> Play playlist</button></div></div><div className="track-table"><div className="track-header"><span>#</span><span>TRACK</span><span>ALBUM</span><span>MOOD</span><span><Clock3 size={15}/></span></div>{list.map((track,index) => <TrackRow key={track.id} track={track} index={index} list={list}/>)}</div></div>;
}
function LikedView() {
  const { playTrack } = usePlayer();
  return <div className="page-content inner-page"><span className="section-kicker">YOUR PERSONAL COLLECTION</span><h1 className="page-title">Liked Songs</h1><p className="page-subtitle">The tracks you keep coming back to.</p><div className="track-table"><div className="track-header"><span>#</span><span>TRACK</span><span>ALBUM</span><span>MOOD</span><span><Clock3 size={15}/></span></div>{tracks.slice(0,5).map((track,index) => <TrackRow key={track.id} track={track} index={index} list={tracks.slice(0,5)}/>)}</div></div>;
}
function Shell() {
  const [activeView,setActiveView] = useState('home');
  const [selectedPlaylist,setSelectedPlaylist] = useState(null);
  const [mobileOpen,setMobileOpen] = useState(false);
  const navigate = (view) => { setActiveView(view); setSelectedPlaylist(null); };
  const openPlaylist = (playlist) => { setSelectedPlaylist(playlist); setActiveView('playlist'); };
  return <div className="app-shell"><Sidebar activeView={activeView} onNavigate={navigate} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)}/><main className="main-panel"><Topbar onMenu={() => setMobileOpen(true)} onSearch={() => navigate('search')}/>{activeView === 'home' && <HomeView onPlaylist={openPlaylist}/ >}{activeView === 'search' && <SearchView/>}{activeView === 'playlist' && selectedPlaylist && <PlaylistView playlist={selectedPlaylist} onBack={() => navigate('home')}/ >}{activeView === 'liked' && <LikedView/>}</main><PlayerBar/></div>;
}
export default function App() { return <PlayerProvider><Shell/></PlayerProvider>; }