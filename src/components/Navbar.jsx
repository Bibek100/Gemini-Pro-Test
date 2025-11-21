import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <div className="logo">
          <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', height: '32px', width: '32px', fill: 'var(--primary)' }} aria-hidden="true" role="presentation" focusable="false">
            <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.96 3.396l.01.415.001.228c0 4.062-2.877 6.478-6.357 6.478-2.224 0-4.556-1.258-6.709-3.386l-.257-.26-.177-.179-.177.179-.257.26c-2.153 2.128-4.485 3.386-6.709 3.386-3.48 0-6.357-2.416-6.357-6.478l.001-.228.01-.415c.05-.924.293-1.805.96-3.396l.145-.353c.986-2.295 5.146-11.006 7.1-14.836l.533-1.025C12.537 1.963 13.992 1 16 1zm0 2c-1.273 0-2.29.753-3.213 2.447l-.448.86L16 13.433l3.66-7.127.448-.86C19.29 3.753 18.273 3 17 3h-1z"></path>
          </svg>
          <span className="logo-text">airbnb</span>
        </div>

        <div className="search-bar-container">
          <div className="search-bar">
            <div className="search-item">Anywhere</div>
            <div className="divider"></div>
            <div className="search-item">Any week</div>
            <div className="divider"></div>
            <div className="search-item search-item-gray">Add guests</div>
            <div className="search-icon">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', fill: 'none', height: '12px', width: '12px', stroke: 'white', strokeWidth: '5.33333', overflow: 'visible' }} aria-hidden="true" role="presentation" focusable="false"><g fill="none"><path d="m13 24c6.0751322 0 11-4.9248678 11-11 0-6.07513225-4.9248678-11-11-11-6.07513225 0-11 4.92486775-11 11 0 6.0751322 4.92486775 11 11 11zm8-3 9 9"></path></g></svg>
            </div>
          </div>
        </div>

        <div className="user-actions">
          <div className="host-link">Airbnb your home</div>
          <div className="globe-icon">
            <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', height: '16px', width: '16px', fill: 'currentColor' }} aria-hidden="true" role="presentation" focusable="false"><path d="m8.002.25a7.77 7.77 0 0 1 7.748 7.776 7.75 7.75 0 0 1 -7.521 7.72l-.246.004a7.75 7.75 0 0 1 -7.73-7.513l-.003-.245a7.75 7.75 0 0 1 7.752-7.742zm1.949 8.5h-3.903c.155 2.897 1.176 5.343 1.886 5.493l.068.007c.68-.002 1.72-2.365 1.949-5.5zm-3.916-1.5h3.916c-.155-2.897-1.176-5.343-1.886-5.493l-.068-.007c-.68.002-1.72 2.365-1.949 5.5zm1.439 7.013c-2.137-.274-3.2-2.636-3.366-5.513h-2.614c.218 3.064 2.531 5.35 5.98 5.513zm-3.35-7.013c.165-2.877 1.216-5.239 3.35-5.513-.013.016-3.38 1.102-5.954 5.513zm7.763 5.513c3.31-.104 5.636-2.354 5.979-5.513h-2.613c-.166 2.877-1.23 5.239-3.366 5.513zm-3.366-12.526c2.134.274 3.184 2.636 3.366 5.513h2.614c-.217-3.064-2.53-5.35-5.98-5.513z"></path></svg>
          </div>
          <div className="profile-menu">
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', height: '16px', width: '16px', fill: 'currentColor' }} aria-hidden="true" role="presentation" focusable="false"><g fill="none" fillRule="evenodd"><path d="m2 16h28"></path><path d="m2 24h28"></path><path d="m2 8h28"></path></g></svg>
            <div className="avatar">
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', height: '30px', width: '30px', fill: 'currentColor', color: '#717171' }} aria-hidden="true" role="presentation" focusable="false"><path d="m16 .7c-8.437 0-15.3 6.863-15.3 15.3s6.863 15.3 15.3 15.3 15.3-6.863 15.3-15.3-6.863-15.3-15.3-15.3zm0 28c-4.021 0-7.605-1.884-9.933-4.81a12.425 12.425 0 0 1 6.451-4.4 6.507 6.507 0 0 1 -3.018-5.49c0-3.584 2.916-6.5 6.5-6.5s6.5 2.916 6.5 6.5a6.513 6.513 0 0 1 -3.019 5.491 12.42 12.42 0 0 1 6.452 4.4c-2.328 2.925-5.912 4.809-9.933 4.809z"></path></svg>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
