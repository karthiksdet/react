import React, { useState, useRef } from 'react';
import useClickOutside from './hooks/useClickOutside';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Use custom hook
  useClickOutside(dropdownRef, () => setIsOpen(false));

  return (
    <div className="container">
      <h1>Click Outside Detection Demo</h1>

      <div className="dropdown-container" ref={dropdownRef}>
        <button className="dropdown-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? 'Close Menu' : 'Open Menu'}
        </button>

        {isOpen && (
          <ul className="dropdown-menu">
            <li>Profile</li>
            <li>Settings</li>
            <li>Logout</li>
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
