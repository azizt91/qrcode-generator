/**
 * Logo Uploader Component
 * 
 * Handles logo file upload with validation.
 * Supports PNG/JPG files up to 2MB.
 */

import React, { useRef } from 'react';

// Maximum file size: 2MB
const MAX_FILE_SIZE = 2 * 1024 * 1024;

// Allowed file types
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg'];

const LogoUploader = ({
    logo,
    onLogoChange,
    onLogoRemove,
    disabled = false
}) => {
    const fileInputRef = useRef(null);

    /**
     * Handle file selection
     */
    const handleFileSelect = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        // Validate file type
        if (!ALLOWED_TYPES.includes(file.type)) {
            alert('Format file tidak didukung. Gunakan PNG atau JPG.');
            return;
        }

        // Validate file size
        if (file.size > MAX_FILE_SIZE) {
            alert('Logo maksimal 2MB. Silakan pilih file yang lebih kecil.');
            return;
        }

        // Create object URL for preview
        const imageUrl = URL.createObjectURL(file);
        onLogoChange(imageUrl);
    };

    /**
     * Trigger file input click
     */
    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    /**
     * Handle logo removal
     */
    const handleRemove = () => {
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        onLogoRemove();
    };

    return (
        <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
                Logo
            </label>

            {/* Hidden file input */}
            <input
                ref={fileInputRef}
                type="file"
                accept=".png,.jpg,.jpeg"
                onChange={handleFileSelect}
                className="hidden"
                disabled={disabled}
            />

            {logo ? (
                /* Logo Preview */
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <img
                        src={logo}
                        alt="Logo preview"
                        className="w-12 h-12 object-contain rounded-lg bg-white border border-gray-200"
                    />
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-700 truncate">
                            Logo tersedia
                        </p>
                        <p className="text-xs text-gray-500">
                            PNG/JPG, maks 2MB
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={handleRemove}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Hapus logo"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>
                </div>
            ) : (
                /* Upload Button */
                <button
                    type="button"
                    onClick={handleUploadClick}
                    disabled={disabled}
                    className={`
            w-full p-4 border-2 border-dashed rounded-lg
            flex flex-col items-center justify-center gap-2
            transition-all duration-150
            ${disabled
                            ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                            : 'border-gray-300 hover:border-indigo-400 hover:bg-indigo-50 text-gray-500 hover:text-indigo-600 cursor-pointer'
                        }
          `}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-8 h-8"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                            fillRule="evenodd"
                            d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                            clipRule="evenodd"
                        />
                    </svg>
                    <span className="text-sm font-medium">
                        {disabled ? 'Aktifkan logo terlebih dahulu' : 'Upload Logo'}
                    </span>
                    <span className="text-xs text-gray-400">
                        PNG/JPG, maks 2MB
                    </span>
                </button>
            )}
        </div>
    );
};

export default LogoUploader;
