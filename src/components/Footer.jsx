import React from 'react';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <p>&copy; {new Date().getFullYear()} Shariq Mehmood. All Rights Reserved. Built with <span style={{ color: '#0df' }}>♥</span> and Glassmorphism.</p>
            </div>
        </footer>
    );
}
