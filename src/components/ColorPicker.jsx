/**
 * Color Picker Component
 * 
 * A color picker with preset colors and custom color input.
 * Supports gradient option as well.
 */

import React from 'react';

// Preset colors with labels
const presetColors = [
    { name: 'Hitam', color: '#000000' },
    { name: 'Biru', color: '#2563eb' },
    { name: 'Hijau', color: '#16a34a' },
    { name: 'Ungu', color: '#9333ea' },
    { name: 'Merah', color: '#dc2626' },
    { name: 'Orange', color: '#ea580c' },
];

const ColorPicker = ({
    label,
    value,
    onChange,
    showPresets = true
}) => {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
                {label}
            </label>

            {/* Preset Colors */}
            {showPresets && (
                <div className="flex flex-wrap gap-2 mb-2">
                    {presetColors.map((preset) => (
                        <button
                            key={preset.color}
                            type="button"
                            title={preset.name}
                            onClick={() => onChange(preset.color)}
                            className={`
                w-8 h-8 rounded-lg border-2 transition-all duration-150
                hover:scale-110 focus:outline-none focus:ring-2
                focus:ring-indigo-500 focus:ring-offset-1
                ${value === preset.color
                                    ? 'border-indigo-500 ring-2 ring-indigo-500 ring-offset-1'
                                    : 'border-gray-200'
                                }
              `}
                            style={{ backgroundColor: preset.color }}
                        >
                            <span className="sr-only">{preset.name}</span>
                        </button>
                    ))}
                </div>
            )}

            {/* Custom Color Input */}
            <div className="flex items-center gap-2">
                <div className="relative">
                    <input
                        type="color"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        className="w-10 h-10 rounded-lg border-2 border-gray-200 cursor-pointer
                       overflow-hidden appearance-none bg-transparent"
                    />
                </div>
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="#000000"
                    className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                     uppercase font-mono"
                />
            </div>
        </div>
    );
};

export default ColorPicker;
