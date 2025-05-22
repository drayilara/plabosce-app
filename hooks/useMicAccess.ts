"use client"

import { useState, useEffect, useCallback } from 'react';

type MicPermissionState = PermissionState | 'unsupported';

export default function useMicAccess(): {
  micPermissionState: MicPermissionState;
  requestAccess: () => Promise<void>;
} {
  const [micPermissionState, setMicPermissionState] = useState<MicPermissionState>('unsupported');

  useEffect(() => {
    if (!navigator.permissions) return;
    let status: PermissionStatus;
    navigator.permissions
      .query({ name: 'microphone' as PermissionName })
      .then((s) => {
        status = s;
        setMicPermissionState(s.state);
        s.onchange = () => setMicPermissionState(s.state);
      })
      .catch(() => {});
    return () => {
      if (status) status.onchange = null;
    };
  }, []);

  const requestAccess = useCallback(async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicPermissionState('granted');
    } catch (err: any) {
      setMicPermissionState(err?.name === 'NotAllowedError' ? 'denied' : micPermissionState);
    }
  }, [micPermissionState]);

  return { micPermissionState, requestAccess };
}
