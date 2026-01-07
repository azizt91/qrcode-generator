/**
 * Footer Component
 * 
 * Displays the application footer with copyright and links.
 */

import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full py-6 px-4 mt-auto border-t border-gray-100">
            <div className="max-w-6xl mx-auto text-center">
                <p className="text-sm text-gray-500">
                    © {currentYear} QR Code Generator. All rights reserved.
                </p>
                <p className="text-xs text-gray-400 mt-1">
                    Built with React, Tailwind CSS & qr-code-styling
                </p>
            </div>
        </footer>
    );
};

export default Footer;
