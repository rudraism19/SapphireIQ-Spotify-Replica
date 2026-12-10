import { ChevronLeft, ChevronRight, Search, Menu, Bell, UserRound } from 'lucide-react';
export default function Topbar({ onMenu, onSearch }) {
  return <header className="topbar">
    <button className="icon-button menu-trigger" onClick={onMenu}><Menu size={20}/></button>
    <div className="history-actions"><button className="round-button"><ChevronLeft size={18}/></button><button className="round-button"><ChevronRight size={18}/></button></div>
    <button className="top-search" onClick={onSearch}><Search size={17}/><span>What do you want to play?</span><kbd>⌘ K</kbd></button>
    <div className="topbar-right"><button className="icon-button notification"><Bell size={18}/></button><button className="profile-button"><span className="avatar">R</span><span>Rudra</span></button></div>
  </header>;
}