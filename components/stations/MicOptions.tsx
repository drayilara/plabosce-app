import React from 'react';

interface MicDeviceDropdownProps {
  devices: { deviceId: string; label?: string }[];
  activeDeviceId: string;
  setActiveMediaDevice: (deviceId: string) => void;
}

export default function MicDeviceDropdown({
  devices,
  activeDeviceId,
  setActiveMediaDevice,
}: MicDeviceDropdownProps) {
  return (
    <div style={{ padding: 16, background: '#18191b', borderRadius: 12, width: 300 }}>
      <h3 style={{ color: '#fff', marginBottom: 12 }}>Select Microphone</h3>
      {devices.length === 0 && (
        <div style={{ color: '#fff', opacity: 0.7 }}>No microphones found.</div>
      )}
      {devices.map(device => {
        const isActive = device.deviceId === activeDeviceId;
        return (
          <div
            key={device.deviceId}
            onClick={() => setActiveMediaDevice(device.deviceId)}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '5px 7px',
              marginBottom: 8,
              borderRadius: 8,
              background: isActive ? '#23272f' : 'transparent',
              color: isActive ? '#22d3ee' : '#fff',
              fontWeight: isActive ? 'bold' : 'normal',
              cursor: 'pointer',
              border: isActive ? '2px solid #22d3ee' : '2px solid transparent',
              transition: 'background 0.15s, color 0.15s, border 0.15s',
              position: 'relative',
            }}
          >
            <span style={{ flex: 1 }}>
              {device.label || 'Unnamed microphone'}
            </span>
            {isActive && (
              <span style={{ marginLeft: 8 }}>
                <Checkmark />
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}


const Checkmark = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
    <path d="M5 10.5L9 14.5L15 7.5" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
