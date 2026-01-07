/**
 * QR Code Generator Component
 * 
 * Main component that combines all QR code generation functionality.
 * Handles QR type selection, data input, customization, and export.
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';

// Import hooks and utilities
import useQRCode from '../hooks/useQRCode';
import { formatTextURL, formatWiFi, formatWhatsApp, formatVCard } from '../utils/qrFormatters';

// Import components
import QRTypeSelector from './QRTypeSelector';
import ToggleSwitch from './ToggleSwitch';
import ColorPicker from './ColorPicker';
import LogoUploader from './LogoUploader';
import DownloadButtons from './DownloadButtons';
import { TextURLForm, WiFiForm, WhatsAppForm, VCardForm } from './forms';

/**
 * Main QR Code Generator Component
 */
const QRCodeGenerator = () => {
    // QR Type state
    const [qrType, setQRType] = useState('text');

    // Form data state for each QR type
    const [formData, setFormData] = useState({
        text: { text: '' },
        wifi: { ssid: '', password: '', encryption: 'WPA', hidden: false },
        whatsapp: { phone: '', message: '' },
        vcard: { firstName: '', lastName: '', phone: '', email: '', organization: '', title: '', website: '' }
    });

    // Customization states
    const [useLogo, setUseLogo] = useState(false);
    const [logo, setLogo] = useState('');
    const [dotColor, setDotColor] = useState('#000000');
    const [bgColor, setBgColor] = useState('#ffffff');

    // Initialize QR code hook
    const {
        qrRef,
        updateData,
        updateColors,
        updateLogo,
        removeLogo,
        downloadPNG,
        downloadSVG
    } = useQRCode({
        data: 'https://example.com',
        dotsOptions: { color: dotColor, type: 'rounded' },
        backgroundOptions: { color: bgColor }
    });

    /**
     * Generate QR code data based on selected type and form data
     */
    const qrData = useMemo(() => {
        const data = formData[qrType];

        switch (qrType) {
            case 'text':
                return formatTextURL(data.text || '');
            case 'wifi':
                if (!data.ssid) return '';
                return formatWiFi(data);
            case 'whatsapp':
                if (!data.phone) return '';
                return formatWhatsApp(data);
            case 'vcard':
                if (!data.firstName && !data.lastName) return '';
                return formatVCard(data);
            default:
                return '';
        }
    }, [qrType, formData]);

    /**
     * Update QR code when data changes
     */
    useEffect(() => {
        updateData(qrData || 'https://example.com');
    }, [qrData, updateData]);

    /**
     * Update QR code colors when they change
     */
    useEffect(() => {
        updateColors(dotColor, bgColor);
    }, [dotColor, bgColor, updateColors]);

    /**
     * Update logo when it changes
     */
    useEffect(() => {
        if (useLogo && logo) {
            updateLogo(logo);
        } else {
            removeLogo();
        }
    }, [useLogo, logo, updateLogo, removeLogo]);

    /**
     * Handle form data change for specific QR type
     */
    const handleFormChange = useCallback((type, data) => {
        setFormData(prev => ({
            ...prev,
            [type]: { ...prev[type], ...data }
        }));
    }, []);

    /**
     * Handle logo change
     */
    const handleLogoChange = useCallback((logoUrl) => {
        setLogo(logoUrl);
    }, []);

    /**
     * Handle logo removal
     */
    const handleLogoRemove = useCallback(() => {
        setLogo('');
    }, []);

    /**
     * Check if QR code has valid data
     */
    const hasValidData = qrData && qrData.length > 0;

    /**
     * Render form based on selected QR type
     */
    const renderForm = () => {
        switch (qrType) {
            case 'text':
                return (
                    <TextURLForm
                        data={formData.text}
                        onChange={(data) => handleFormChange('text', data)}
                    />
                );
            case 'wifi':
                return (
                    <WiFiForm
                        data={formData.wifi}
                        onChange={(data) => handleFormChange('wifi', data)}
                    />
                );
            case 'whatsapp':
                return (
                    <WhatsAppForm
                        data={formData.whatsapp}
                        onChange={(data) => handleFormChange('whatsapp', data)}
                    />
                );
            case 'vcard':
                return (
                    <VCardForm
                        data={formData.vcard}
                        onChange={(data) => handleFormChange('vcard', data)}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className="w-full max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Left Column - Controls */}
                <div className="space-y-6">
                    {/* QR Type Selection Card */}
                    <div className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100 border border-gray-100">
                        <QRTypeSelector
                            selectedType={qrType}
                            onChange={setQRType}
                        />
                    </div>

                    {/* Data Input Card */}
                    <div className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100 border border-gray-100">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Masukkan Data
                        </h2>
                        {renderForm()}
                    </div>

                    {/* Customization Card */}
                    <div className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100 border border-gray-100">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Kustomisasi
                        </h2>

                        <div className="space-y-5">
                            {/* Logo Toggle */}
                            <ToggleSwitch
                                label="Gunakan Logo"
                                description="Tambahkan logo di tengah QR code"
                                enabled={useLogo}
                                onChange={setUseLogo}
                            />

                            {/* Logo Uploader */}
                            {useLogo && (
                                <div className="animate-fade-in">
                                    <LogoUploader
                                        logo={logo}
                                        onLogoChange={handleLogoChange}
                                        onLogoRemove={handleLogoRemove}
                                    />
                                </div>
                            )}

                            {/* Divider */}
                            <hr className="border-gray-100" />

                            {/* Color Pickers */}
                            <ColorPicker
                                label="Warna QR Code"
                                value={dotColor}
                                onChange={setDotColor}
                            />

                            <ColorPicker
                                label="Warna Background"
                                value={bgColor}
                                onChange={setBgColor}
                            />
                        </div>
                    </div>
                </div>

                {/* Right Column - Preview & Download */}
                <div className="lg:sticky lg:top-6 lg:self-start space-y-6">
                    {/* QR Preview Card */}
                    <div className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100 border border-gray-100">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Preview
                        </h2>

                        {/* QR Code Container */}
                        <div
                            className="flex items-center justify-center p-4 sm:p-6 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100"
                        >
                            <div
                                ref={qrRef}
                                className="qr-container rounded-lg overflow-hidden shadow-xl"
                                style={{ backgroundColor: bgColor }}
                            />
                        </div>

                        {/* Status Indicator */}
                        <div className="mt-4 flex items-center justify-center gap-2">
                            <span
                                className={`w-2 h-2 rounded-full ${hasValidData ? 'bg-green-500' : 'bg-yellow-500'}`}
                            />
                            <span className="text-sm text-gray-500">
                                {hasValidData ? 'QR Code siap didownload' : 'Masukkan data untuk generate QR'}
                            </span>
                        </div>
                    </div>

                    {/* Download Card */}
                    <div className="bg-white rounded-2xl p-6 shadow-lg shadow-gray-100 border border-gray-100">
                        <DownloadButtons
                            onDownloadPNG={() => downloadPNG('qrcode')}
                            onDownloadSVG={() => downloadSVG('qrcode')}
                            disabled={!hasValidData}
                        />
                    </div>

                    {/* Info Card */}
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100">
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-5 h-5 text-indigo-500"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-medium text-indigo-800 text-sm">Tips</h3>
                                <p className="text-xs text-indigo-600 mt-1">
                                    QR Code menggunakan error correction level H (30%) untuk memastikan tetap dapat di-scan meskipun menggunakan logo.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QRCodeGenerator;
