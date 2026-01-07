/**
 * WiFi Form Component
 * 
 * Form for WiFi QR codes with SSID, password, and encryption type.
 */

import React from 'react';

const encryptionOptions = [
    { value: 'WPA', label: 'WPA/WPA2' },
    { value: 'WEP', label: 'WEP' },
    { value: 'nopass', label: 'Tidak ada password' },
];

const WiFiForm = ({ data, onChange }) => {
    const handleChange = (field, value) => {
        onChange({ ...data, [field]: value });
    };

    return (
        <div className="space-y-4">
            {/* SSID */}
            <div>
                <label
                    htmlFor="wifi-ssid"
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    Nama WiFi (SSID) <span className="text-red-500">*</span>
                </label>
                <input
                    id="wifi-ssid"
                    type="text"
                    value={data.ssid || ''}
                    onChange={(e) => handleChange('ssid', e.target.value)}
                    placeholder="Masukkan nama WiFi..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                     transition-all duration-150 placeholder:text-gray-400"
                />
            </div>

            {/* Encryption Type */}
            <div>
                <label
                    htmlFor="wifi-encryption"
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    Keamanan
                </label>
                <select
                    id="wifi-encryption"
                    value={data.encryption || 'WPA'}
                    onChange={(e) => handleChange('encryption', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                     transition-all duration-150 bg-white"
                >
                    {encryptionOptions.map(option => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>

            {/* Password */}
            {data.encryption !== 'nopass' && (
                <div>
                    <label
                        htmlFor="wifi-password"
                        className="block text-sm font-medium text-gray-700 mb-1"
                    >
                        Password
                    </label>
                    <input
                        id="wifi-password"
                        type="text"
                        value={data.password || ''}
                        onChange={(e) => handleChange('password', e.target.value)}
                        placeholder="Masukkan password WiFi..."
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                       transition-all duration-150 placeholder:text-gray-400"
                    />
                </div>
            )}

            {/* Hidden Network Toggle */}
            <div className="flex items-center gap-3">
                <input
                    id="wifi-hidden"
                    type="checkbox"
                    checked={data.hidden || false}
                    onChange={(e) => handleChange('hidden', e.target.checked)}
                    className="w-4 h-4 text-indigo-600 border-gray-300 rounded
                     focus:ring-indigo-500"
                />
                <label
                    htmlFor="wifi-hidden"
                    className="text-sm text-gray-700"
                >
                    Jaringan tersembunyi
                </label>
            </div>
        </div>
    );
};

export default WiFiForm;
