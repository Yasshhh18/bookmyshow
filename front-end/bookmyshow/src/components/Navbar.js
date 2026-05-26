import React from 'react';

const locations = ['Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Hyderabad'];

export default function Navbar({ location, setLocation, search, setSearch }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h1>BookMyShow</h1>
        <select className="nav-select" value={location} onChange={e => setLocation(e.target.value)}>
          {locations.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>
      <div className="nav-right">
        <input className="nav-search" placeholder="Search movies..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
    </nav>
  );
}
