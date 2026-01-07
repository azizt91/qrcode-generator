/**
 * Text/URL Form Component
 * 
 * Simple input form for text or URL QR codes.
 */

import React from 'react';

const TextURLForm = ({ data, onChange }) => {
    return (
        <div className="space-y-4">
            <div>
                <label
                    htmlFor="text-input"
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    Text atau URL
                </label>
                <textarea
                    id="text-input"
                    value={data.text || ''}
                    onChange={(e) => onChange({ text: e.target.value })}
                    placeholder="Masukkan text atau URL..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                     resize-none transition-all duration-150
                     placeholder:text-gray-400"
                />
                <p className="text-xs text-gray-500 mt-1">
                    Contoh: https://example.com atau teks apapun
                </p>
            </div>
        </div>
    );
};

export default TextURLForm;
