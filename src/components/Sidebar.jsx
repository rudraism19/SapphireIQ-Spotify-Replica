import { Headphones, Home, Search, Library, Plus, Heart, Disc3, X } from 'lucide-react';
export default function Sidebar({ activeView, onNavigate, mobileOpen, onClose }) {
  const nav = (view, Icon, label) => <button className={`nav-link ${activeView === view ? 'active' : ''}`} onClick={() => { onNavigate(view); onClose(); }}><Icon size={18}/><span>{label}</span></button>;
  return <>
    {mobileOpen && <button className="scrim" aria-label="Close menu" onClick={onClose}/>}
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="brand-row"><div className="brand-mark"><Headphones size={20}/></div><span>Sapphire<span className="brand-accent">IQ</span></span><button className="icon-button mobile-close" onClick={onClose}><X size={18}/></button></div>
      <nav className="primary-nav">{nav('home', Home, 'Home')}{nav('search', Search, 'Search')}</nav>
      <div className="library-heading"><div><Library size={18}/><span>Your Library</span></div><button className="icon-button" title="Create playlist"><Plus size={19}/></button></div>
      <div className="library-pills"><button className="pill active">Playlists</button><button className="pill">Artists</button></div>
      <div className="side-playlists">
        <button className="side-item" onClick={() => onNavigate('liked')}><div className="liked-cover"><Heart size={17} fill="white"/></div><span><b>Liked Songs</b><small>Playlist · 12 songs</small></span></button>
        <button className="side-item"><div className="side-cover cover-one"><Disc3/></div><span><b>Daily Rotation</b><small>Made for you</small></span></button>
        <button className="side-item"><div className="side-cover cover-two"><Disc3/></div><span><b>After Hours</b><small>Playlist · 28 songs</small></span></button>
        <button className="side-item"><div className="side-cover cover-three"><Disc3/></div><span><b>Deep Work</b><small>Playlist · 34 songs</small></span></button>
      </div>
      <div className="sidebar-bottom"><span className="online-dot"/> All sound, one place.</div>
    </aside>
  </>;
}