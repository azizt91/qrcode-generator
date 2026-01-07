/**
 * Download Buttons Component
 * 
 * Buttons to download QR code as PNG or SVG.
 */

import React from 'react';

const DownloadButtons = ({ onDownloadPNG, onDownloadSVG, disabled = false }) => {
    return (
        <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
                Download QR Code
            </label>

            <div className="grid grid-cols-2 gap-3">
                {/* PNG Download */}
                <button
                    type="button"
                    onClick={onDownloadPNG}
                    disabled={disabled}
                    className={`
            flex items-center justify-center gap-2 px-4 py-3 rounded-xl
            font-medium text-sm transition-all duration-200
            ${disabled
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 shadow-lg shadow-indigo-200 hover:shadow-xl'
                        }
          `}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                    PNG
                </button>

                {/* SVG Download */}
                <button
                    type="button"
                    onClick={onDownloadSVG}
                    disabled={disabled}
                    className={`
            flex items-center justify-center gap-2 px-4 py-3 rounded-xl
            font-medium text-sm border-2 transition-all duration-200
            ${disabled
                            ? 'border-gray-200 text-gray-400 cursor-not-allowed bg-gray-50'
                            : 'border-indigo-500 text-indigo-600 hover:bg-indigo-50'
                        }
          `}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                    SVG
                </button>
            </div>
        </div>
    );
};

export default DownloadButtons;
