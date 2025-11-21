import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-left">
                        <span>© 2023 Airbnb, Inc.</span>
                        <span className="dot">·</span>
                        <a href="#">Privacy</a>
                        <span className="dot">·</span>
                        <a href="#">Terms</a>
                        <span className="dot">·</span>
                        <a href="#">Sitemap</a>
                    </div>
                    <div className="footer-right">
                        <div className="footer-item">
                            <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '16px', width: '16px', fill: 'currentColor' }}><path d="m8.002.25a7.77 7.77 0 0 1 7.748 7.776 7.75 7.75 0 0 1 -7.521 7.72l-.246.004a7.75 7.75 0 0 1 -7.73-7.513l-.003-.245a7.75 7.75 0 0 1 7.752-7.742zm1.949 8.5h-3.903c.155 2.897 1.176 5.343 1.886 5.493l.068.007c.68-.002 1.72-2.365 1.949-5.5zm-3.916-1.5h3.916c-.155-2.897-1.176-5.343-1.886-5.493l-.068-.007c-.68.002-1.72 2.365-1.949 5.5zm1.439 7.013c-2.137-.274-3.2-2.636-3.366-5.513h-2.614c.218 3.064 2.531 5.35 5.98 5.513zm-3.35-7.013c.165-2.877 1.216-5.239 3.35-5.513-.013.016-3.38 1.102-5.954 5.513zm7.763 5.513c3.31-.104 5.636-2.354 5.979-5.513h-2.613c-.166 2.877-1.23 5.239-3.366 5.513zm-3.366-12.526c2.134.274 3.184 2.636 3.366 5.513h2.614c-.217-3.064-2.53-5.35-5.98-5.513z"></path></svg>
                            <span>English (US)</span>
                        </div>
                        <div className="footer-item">
                            <span>$ USD</span>
                        </div>
                        <div className="footer-item">
                            <span>Support & Resources</span>
                            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', fill: 'none', height: '12px', width: '12px', stroke: 'currentColor', strokeWidth: 4, overflow: 'visible' }}><path fill="none" d="m20 28-11.29289322-11.2928932c-.39052429-.3905243-.39052429-1.0236893 0-1.4142136l11.29289322-11.2928932"></path></svg>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
