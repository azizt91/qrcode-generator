/**
 * Toggle Switch Component
 * 
 * A reusable toggle switch for boolean options.
 * Used for "Use Logo" toggle in QR generator.
 */

import React from 'react';

const ToggleSwitch = ({
    label,
    enabled,
    onChange,
    description = ''
}) => {
    return (
        <div className="flex items-center justify-between py-2">
            <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-700">
                    {label}
                </span>
                {description && (
                    <span className="text-xs text-gray-500">
                        {description}
                    </span>
                )}
            </div>

            <button
                type="button"
                role="switch"
                aria-checked={enabled}
                onClick={() => onChange(!enabled)}
                className={`
          relative inline-flex h-6 w-11 items-center rounded-full
          transition-colors duration-200 ease-in-out focus:outline-none
          focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
          ${enabled ? 'bg-indigo-600' : 'bg-gray-200'}
        `}
            >
                <span
                    className={`
            inline-block h-4 w-4 transform rounded-full bg-white
            shadow-sm transition-transform duration-200 ease-in-out
            ${enabled ? 'translate-x-6' : 'translate-x-1'}
          `}
                />
            </button>
        </div>
    );
};

export default ToggleSwitch;
