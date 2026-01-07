/**
 * Custom React Hook for QR Code Generation
 * 
 * This hook manages the QR code generation logic using qr-code-styling library.
 * It handles creating, updating, and rendering QR codes with various options.
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import QRCodeStyling from 'qr-code-styling';

/**
 * Default QR code options
 */
const defaultOptions = {
    width: 250,
    height: 250,
    type: 'svg',
    data: '',
    image: '',
    dotsOptions: {
        color: '#000000',
        type: 'rounded'
    },
    backgroundOptions: {
        color: '#ffffff'
    },
    imageOptions: {
        crossOrigin: 'anonymous',
        margin: 10,
        imageSize: 0.4
    },
    cornersSquareOptions: {
        type: 'extra-rounded',
        color: '#000000'
    },
    cornersDotOptions: {
        type: 'dot',
        color: '#000000'
    },
    qrOptions: {
        errorCorrectionLevel: 'H' // High error correction for logo support
    }
};

/**
 * useQRCode Hook
 * 
 * @param {Object} initialOptions - Initial QR code options
 * @returns {Object} - QR code instance, ref, and control functions
 */
export const useQRCode = (initialOptions = {}) => {
    // Merge default options with initial options
    const [options, setOptions] = useState({
        ...defaultOptions,
        ...initialOptions
    });

    // Ref for the QR code container element
    const qrRef = useRef(null);

    // Ref for the QR code instance
    const qrCodeRef = useRef(null);

    /**
     * Initialize QR code instance
     */
    useEffect(() => {
        // Create new QR code instance
        qrCodeRef.current = new QRCodeStyling(options);

        // Append to container if available
        if (qrRef.current) {
            qrRef.current.innerHTML = '';
            qrCodeRef.current.append(qrRef.current);
        }

        // Cleanup on unmount to prevent memory leaks
        return () => {
            if (qrCodeRef.current) {
                qrCodeRef.current = null;
            }
            if (qrRef.current) {
                qrRef.current.innerHTML = '';
            }
        };
    }, []);

    /**
     * Update QR code when options change
     */
    useEffect(() => {
        if (qrCodeRef.current) {
            qrCodeRef.current.update(options);
        }
    }, [options]);

    /**
     * Update QR code data
     */
    const updateData = useCallback((data) => {
        setOptions(prev => ({
            ...prev,
            data: data || ''
        }));
    }, []);

    /**
     * Update QR code colors
     */
    const updateColors = useCallback((dotColor, bgColor) => {
        setOptions(prev => ({
            ...prev,
            dotsOptions: {
                ...prev.dotsOptions,
                color: dotColor
            },
            cornersSquareOptions: {
                ...prev.cornersSquareOptions,
                color: dotColor
            },
            cornersDotOptions: {
                ...prev.cornersDotOptions,
                color: dotColor
            },
            backgroundOptions: {
                ...prev.backgroundOptions,
                color: bgColor
            }
        }));
    }, []);

    /**
     * Update logo image
     */
    const updateLogo = useCallback((imageUrl) => {
        setOptions(prev => ({
            ...prev,
            image: imageUrl || ''
        }));
    }, []);

    /**
     * Remove logo
     */
    const removeLogo = useCallback(() => {
        setOptions(prev => ({
            ...prev,
            image: ''
        }));
    }, []);

    /**
     * Download QR code as PNG
     */
    const downloadPNG = useCallback((filename = 'qrcode') => {
        if (qrCodeRef.current) {
            qrCodeRef.current.download({
                name: filename,
                extension: 'png'
            });
        }
    }, []);

    /**
     * Download QR code as SVG
     */
    const downloadSVG = useCallback((filename = 'qrcode') => {
        if (qrCodeRef.current) {
            qrCodeRef.current.download({
                name: filename,
                extension: 'svg'
            });
        }
    }, []);

    /**
     * Update all options at once
     */
    const updateOptions = useCallback((newOptions) => {
        setOptions(prev => ({
            ...prev,
            ...newOptions
        }));
    }, []);

    return {
        qrRef,
        qrCode: qrCodeRef.current,
        options,
        updateData,
        updateColors,
        updateLogo,
        removeLogo,
        downloadPNG,
        downloadSVG,
        updateOptions
    };
};

export default useQRCode;
