import React from 'react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} растения и животные в природе</p>
                <div className="footer-links">
                    <a href="/privacy">Политика конфиденциальности</a>
                </div>
            </div>
        </footer>
    );
}