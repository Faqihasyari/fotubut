import { useCallback, useEffect, useRef, useState } from 'react';

export type CameraStatus =
  | 'idle'
  | 'prompt'
  | 'requesting'
  | 'ready'
  | 'error';

export type CameraErrorKind =
  | 'denied'
  | 'no-camera'
  | 'busy'
  | 'https-required'
  | 'generic';

function mapMediaError(error: unknown): CameraErrorKind {
  if (typeof window !== 'undefined' && !window.isSecureContext) {
    return 'https-required';
  }
  if (error instanceof DOMException || error instanceof Error) {
    switch (error.name) {
      case 'NotAllowedError':
      case 'PermissionDeniedError':
        return 'denied';
      case 'NotFoundError':
      case 'DevicesNotFoundError':
      case 'OverconstrainedError':
        return 'no-camera';
      case 'NotReadableError':
      case 'TrackStartError':
      case 'AbortError':
        return 'busy';
      case 'SecurityError':
        return 'https-required';
      default:
        return 'generic';
    }
  }
  return 'generic';
}

function stopMediaStream(stream: MediaStream | null): void {
  if (!stream) return;
  stream.getTracks().forEach((track) => track.stop());
}

function checkEnvironmentError(): CameraErrorKind | null {
  if (typeof window !== 'undefined' && !window.isSecureContext) {
    return 'https-required';
  }
  if (
    typeof navigator === 'undefined' ||
    !navigator.mediaDevices?.getUserMedia
  ) {
    return 'no-camera';
  }
  return null;
}

/**
 * Manages front-facing WebRTC camera access (`facingMode: 'user'`, `audio: false`),
 * skips the pre-prompt card only if Permissions API already reports `granted`,
 * and guarantees `track.stop()` on unmount or mode switch.
 */
export function useCamera(enabled: boolean) {
  const [rawStatus, setRawStatus] = useState<Exclude<CameraStatus, 'idle'>>(
    'prompt',
  );
  const [rawErrorKind, setRawErrorKind] = useState<CameraErrorKind | null>(
    null,
  );
  const [stream, setStream] = useState<MediaStream | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const mountedRef = useRef(true);
  const requestIdRef = useRef(0);

  const releaseTracks = useCallback(() => {
    requestIdRef.current += 1;
    stopMediaStream(streamRef.current);
    streamRef.current = null;
  }, []);

  const stopCamera = useCallback(() => {
    releaseTracks();
    setStream(null);
    setRawErrorKind(null);
    setRawStatus('prompt');
  }, [releaseTracks]);

  const requestCamera = useCallback(async () => {
    const envError = checkEnvironmentError();
    if (envError) {
      releaseTracks();
      setStream(null);
      setRawErrorKind(envError);
      setRawStatus('error');
      return;
    }

    releaseTracks();
    const requestId = ++requestIdRef.current;
    setStream(null);
    setRawErrorKind(null);
    setRawStatus('requesting');

    try {
      const nextStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });

      if (!mountedRef.current || requestId !== requestIdRef.current) {
        stopMediaStream(nextStream);
        return;
      }

      streamRef.current = nextStream;
      setStream(nextStream);
      setRawStatus('ready');
    } catch (err) {
      if (!mountedRef.current || requestId !== requestIdRef.current) {
        return;
      }
      setRawErrorKind(mapMediaError(err));
      setRawStatus('error');
    }
  }, [releaseTracks]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      releaseTracks();
    };
  }, [releaseTracks]);

  useEffect(() => {
    if (!enabled) {
      releaseTracks();
      return;
    }

    const envError = checkEnvironmentError();
    if (envError) {
      return;
    }

    let cancelled = false;

    const initCamera = async () => {
      let permissionState: PermissionState | 'unknown' = 'unknown';
      try {
        if (navigator.permissions?.query) {
          const result = await navigator.permissions.query({
            name: 'camera' as PermissionName,
          });
          permissionState = result.state;
        }
      } catch {
        // Safari and older browsers may reject camera permission queries; stay on prompt card.
      }

      if (cancelled || !mountedRef.current) return;

      if (permissionState === 'granted') {
        await requestCamera();
      } else {
        setStream(null);
        setRawErrorKind(null);
        setRawStatus('prompt');
      }
    };

    void initCamera();

    return () => {
      cancelled = true;
      releaseTracks();
    };
  }, [enabled, releaseTracks, requestCamera]);

  const envError = enabled ? checkEnvironmentError() : null;
  const status: CameraStatus = !enabled
    ? 'idle'
    : envError
      ? 'error'
      : rawStatus;
  const errorKind: CameraErrorKind | null = !enabled
    ? null
    : envError ?? rawErrorKind;

  return {
    status,
    errorKind,
    stream: enabled ? stream : null,
    requestCamera,
    stopCamera,
  };
}
