/**
 * Header Component
 * 
 * Displays the application header with logo and title.
 * Features a modern gradient design.
 */

import React from 'react';

const Header = () => {
    return (
        <header className="w-full py-6 px-4">
            <div className="max-w-6xl mx-auto flex items-center justify-center gap-3">
                {/* Logo Icon */}
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-6 h-6 text-white"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                    >
                        <path d="M3 3h7v7H3V3zm2 2v3h3V5H5zm9-2h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5zm11-2h2v2h-2v-2zm2 2h2v2h-2v-2zm-2 2h2v2h-2v-2zm2 2h2v2h-2v-2zm2-4h2v2h-2v-2zm0 4h2v2h-2v-2z" />
                    </svg>
                </div>

                {/* Title */}
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold gradient-text">
                        QR Code Generator
                    </h1>
                    <p className="text-sm text-gray-500 hidden sm:block">
                        Create custom QR codes in seconds
                    </p>
                </div>
            </div>
        </header>
    );
};

export default Header;
