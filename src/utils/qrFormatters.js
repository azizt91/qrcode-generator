/**
 * QR Data Formatters
 * 
 * This module contains utility functions to format data for different QR code types.
 * Each formatter returns a string that can be directly used as QR code data.
 */

/**
 * Format text/URL data (no transformation needed)
 * @param {string} text - The text or URL to encode
 * @returns {string} The text/URL as-is
 */
export const formatTextURL = (text) => {
    return text.trim();
};

/**
 * Format WiFi credentials into WiFi QR code format
 * @param {Object} params - WiFi parameters
 * @param {string} params.ssid - Network name (SSID)
 * @param {string} params.password - Network password
 * @param {string} params.encryption - Encryption type (WPA, WEP, or nopass)
 * @param {boolean} params.hidden - Whether the network is hidden
 * @returns {string} WiFi QR code formatted string
 * 
 * Format: WIFI:T:<encryption>;S:<ssid>;P:<password>;H:<hidden>;;
 */
export const formatWiFi = ({ ssid, password, encryption = 'WPA', hidden = false }) => {
    // Escape special characters in SSID and password
    const escapeValue = (str) => {
        return str.replace(/([\\;,:"'])/g, '\\$1');
    };

    const escapedSSID = escapeValue(ssid);
    const escapedPassword = escapeValue(password);
    const hiddenFlag = hidden ? 'true' : 'false';

    // For open networks, encryption should be 'nopass'
    if (encryption === 'nopass' || !password) {
        return `WIFI:T:nopass;S:${escapedSSID};H:${hiddenFlag};;`;
    }

    return `WIFI:T:${encryption};S:${escapedSSID};P:${escapedPassword};H:${hiddenFlag};;`;
};

/**
 * Format WhatsApp message link
 * @param {Object} params - WhatsApp parameters
 * @param {string} params.phone - Phone number with country code (no + or spaces)
 * @param {string} params.message - Optional preset message
 * @returns {string} WhatsApp deep link URL
 * 
 * Format: https://wa.me/<phone>?text=<encoded_message>
 */
export const formatWhatsApp = ({ phone, message = '' }) => {
    // Clean phone number: remove +, spaces, dashes
    const cleanPhone = phone.replace(/[\s\-\+\(\)]/g, '');

    let url = `https://wa.me/${cleanPhone}`;

    if (message.trim()) {
        const encodedMessage = encodeURIComponent(message.trim());
        url += `?text=${encodedMessage}`;
    }

    return url;
};

/**
 * Format vCard contact information
 * @param {Object} params - vCard parameters
 * @param {string} params.firstName - First name
 * @param {string} params.lastName - Last name
 * @param {string} params.phone - Phone number
 * @param {string} params.email - Email address
 * @param {string} params.organization - Company/Organization name
 * @param {string} params.title - Job title
 * @param {string} params.website - Website URL
 * @returns {string} vCard formatted string
 * 
 * Format: Standard vCard 3.0 format
 */
export const formatVCard = ({
    firstName = '',
    lastName = '',
    phone = '',
    email = '',
    organization = '',
    title = '',
    website = ''
}) => {
    const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0'
    ];

    // Full name (required)
    const fullName = `${firstName} ${lastName}`.trim();
    if (fullName) {
        lines.push(`FN:${fullName}`);
        lines.push(`N:${lastName};${firstName};;;`);
    }

    // Organization
    if (organization) {
        lines.push(`ORG:${organization}`);
    }

    // Job Title
    if (title) {
        lines.push(`TITLE:${title}`);
    }

    // Phone
    if (phone) {
        lines.push(`TEL;TYPE=CELL:${phone}`);
    }

    // Email
    if (email) {
        lines.push(`EMAIL:${email}`);
    }

    // Website
    if (website) {
        lines.push(`URL:${website}`);
    }

    lines.push('END:VCARD');

    return lines.join('\n');
};

/**
 * Get formatter function by QR type
 * @param {string} type - QR type ('text', 'wifi', 'whatsapp', 'vcard')
 * @returns {Function} The appropriate formatter function
 */
export const getFormatter = (type) => {
    const formatters = {
        text: formatTextURL,
        wifi: formatWiFi,
        whatsapp: formatWhatsApp,
        vcard: formatVCard
    };

    return formatters[type] || formatTextURL;
};

export default {
    formatTextURL,
    formatWiFi,
    formatWhatsApp,
    formatVCard,
    getFormatter
};
