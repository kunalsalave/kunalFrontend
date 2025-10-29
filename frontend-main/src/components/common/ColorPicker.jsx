import React from "react";

export default function ColorPicker({ color = "#FFFFFF", onChange, label = "" }) {
  return (
    <div className="flex items-center mb-6">
      <label className="mr-4 font-medium">{label}</label>
      <input
        type="color"
        value={color}
        onChange={e => onChange(e.target.value)}
        className="w-12 h-12 border rounded-lg p-0 cursor-pointer"
        style={{ background: color }}
        aria-label={label}
      />
      <span className="ml-4 text-gray-500">{color}</span>
    </div>
  );
}