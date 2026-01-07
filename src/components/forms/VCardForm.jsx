/**
 * vCard Form Component
 * 
 * Form for vCard QR codes with contact information fields.
 */

import React from 'react';

const VCardForm = ({ data, onChange }) => {
    const handleChange = (field, value) => {
        onChange({ ...data, [field]: value });
    };

    return (
        <div className="space-y-4">
            {/* Name Row */}
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label
                        htmlFor="vcard-firstname"
                        className="block text-sm font-medium text-gray-700 mb-1"
                    >
                        Nama Depan <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="vcard-firstname"
                        type="text"
                        value={data.firstName || ''}
                        onChange={(e) => handleChange('firstName', e.target.value)}
                        placeholder="John"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                       transition-all duration-150 placeholder:text-gray-400"
                    />
                </div>
                <div>
                    <label
                        htmlFor="vcard-lastname"
                        className="block text-sm font-medium text-gray-700 mb-1"
                    >
                        Nama Belakang
                    </label>
                    <input
                        id="vcard-lastname"
                        type="text"
                        value={data.lastName || ''}
                        onChange={(e) => handleChange('lastName', e.target.value)}
                        placeholder="Doe"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                       transition-all duration-150 placeholder:text-gray-400"
                    />
                </div>
            </div>

            {/* Phone */}
            <div>
                <label
                    htmlFor="vcard-phone"
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    Nomor Telepon
                </label>
                <input
                    id="vcard-phone"
                    type="tel"
                    value={data.phone || ''}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+62812345678"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                     transition-all duration-150 placeholder:text-gray-400"
                />
            </div>

            {/* Email */}
            <div>
                <label
                    htmlFor="vcard-email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    Email
                </label>
                <input
                    id="vcard-email"
                    type="email"
                    value={data.email || ''}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                     transition-all duration-150 placeholder:text-gray-400"
                />
            </div>

            {/* Organization & Title Row */}
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label
                        htmlFor="vcard-organization"
                        className="block text-sm font-medium text-gray-700 mb-1"
                    >
                        Perusahaan
                    </label>
                    <input
                        id="vcard-organization"
                        type="text"
                        value={data.organization || ''}
                        onChange={(e) => handleChange('organization', e.target.value)}
                        placeholder="PT Contoh"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                       transition-all duration-150 placeholder:text-gray-400"
                    />
                </div>
                <div>
                    <label
                        htmlFor="vcard-title"
                        className="block text-sm font-medium text-gray-700 mb-1"
                    >
                        Jabatan
                    </label>
                    <input
                        id="vcard-title"
                        type="text"
                        value={data.title || ''}
                        onChange={(e) => handleChange('title', e.target.value)}
                        placeholder="Manager"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                       transition-all duration-150 placeholder:text-gray-400"
                    />
                </div>
            </div>

            {/* Website */}
            <div>
                <label
                    htmlFor="vcard-website"
                    className="block text-sm font-medium text-gray-700 mb-1"
                >
                    Website
                </label>
                <input
                    id="vcard-website"
                    type="url"
                    value={data.website || ''}
                    onChange={(e) => handleChange('website', e.target.value)}
                    placeholder="https://example.com"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                     transition-all duration-150 placeholder:text-gray-400"
                />
            </div>
        </div>
    );
};

export default VCardForm;
