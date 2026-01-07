/**
 * WhatsApp Form Component
 * 
 * Form for WhatsApp QR codes with phone number and optional message.
 */

import React from 'react';

const WhatsAppForm = ({ data, onChange }) => {
    const handleChange = (field, value) => {
        onChange({ ...data, [field]: value });
    };

    return (
        <div className="space-y-4">
            {/* Phone Number */}
            <div>
                <label
                    htmlFor="wa-phone"
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    Nomor WhatsApp <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                        +
                    </span>
                    <input
                        id="wa-phone"
                        type="tel"
                        value={data.phone || ''}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="62812345678"
                        className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                       transition-all duration-150 placeholder:text-gray-400"
                    />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                    Masukkan dengan kode negara (contoh: 62 untuk Indonesia)
                </p>
            </div>

            {/* Preset Message */}
            <div>
                <label
                    htmlFor="wa-message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    Pesan (opsional)
                </label>
                <textarea
                    id="wa-message"
                    value={data.message || ''}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tulis pesan yang akan otomatis terisi..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                     resize-none transition-all duration-150 placeholder:text-gray-400"
                />
            </div>

            {/* Preview */}
            {data.phone && (
                <div className="p-3 bg-green-50 border border-green-100 rounded-xl">
                    <p className="text-xs text-green-600 font-medium mb-1">Preview Link:</p>
                    <p className="text-xs text-green-700 break-all font-mono">
                        wa.me/{data.phone}{data.message ? `?text=${encodeURIComponent(data.message).substring(0, 30)}...` : ''}
                    </p>
                </div>
            )}
        </div>
    );
};

export default WhatsAppForm;
