import {
  ArrowLeft,
  ArrowRight,
  Camera,
  FlipHorizontal2,
  Images,
  RotateCcw,
  Square,
  Timer,
  Upload,
  Zap,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from 'react';
import { useCamera } from '../../hooks/useCamera';
import { t } from '../../i18n/translations';
import {
  ACCEPTED_IMAGE_INPUT,
  captureVideoFrame,
  cropImageFile,
} from '../../lib/imageCrop';
import { useBoothStore } from '../../store/useBoothStore';
import { CameraErrorCard, CameraPermissionCard } from '../camera/CameraGateCard';

const TIMER_OPTIONS: readonly (3 | 5 | 10)[] = [3, 5, 10];
const FLASH_LEAD_MS = 200;
const FLASH_HOLD_MS = 150;
const INTER_SHOT_PREVIEW_MS = 1200;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function createPhotoId(): string {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `photo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Step 3: Camera WebRTC + multi-file Gallery capture screen.
 * Keeps AmbientBackground off, enforces 17:12 slot framing, supports timer/mirror/flash/retake,
 * and allows switching between camera and gallery without losing existing slots.
 */
export function CameraScreen() {
  const locale = useBoothStore((s) => s.locale);
  const captureSource = useBoothStore((s) => s.captureSource);
  const photos = useBoothStore((s) => s.photos);
  const retakeSlot = useBoothStore((s) => s.retakeSlot);
  const timerSeconds = useBoothStore((s) => s.timerSeconds);
  const mirrorEnabled = useBoothStore((s) => s.mirrorEnabled);
  const screenFlashEnabled = useBoothStore((s) => s.screenFlashEnabled);

  const setScreen = useBoothStore((s) => s.setScreen);
  const setCaptureSource = useBoothStore((s) => s.setCaptureSource);
  const setPhotoSlot = useBoothStore((s) => s.setPhotoSlot);
  const setRetakeSlot = useBoothStore((s) => s.setRetakeSlot);
  const setTimerSeconds = useBoothStore((s) => s.setTimerSeconds);
  const setMirrorEnabled = useBoothStore((s) => s.setMirrorEnabled);
  const setScreenFlashEnabled = useBoothStore((s) => s.setScreenFlashEnabled);

  const cameraEnabled = captureSource === 'camera';
  const { status, errorKind, stream, requestCamera, stopCamera } =
    useCamera(cameraEnabled);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const multiUploadInputRef = useRef<HTMLInputElement | null>(null);
  const singleSlotInputRef = useRef<HTMLInputElement | null>(null);
  const replaceSlotTargetRef = useRef<number | null>(null);
  const cancelledRef = useRef(false);

  const [isCapturing, setIsCapturing] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [flashActive, setFlashActive] = useState(false);
  const [justCapturedPreview, setJustCapturedPreview] = useState<string | null>(
    null,
  );
  const [notice, setNotice] = useState<string | null>(null);

  const filledCount = photos.filter((slot) => slot !== null).length;
  const allFilled = filledCount === 4;
  const firstEmptyIndex = photos.findIndex((slot) => slot === null);
  const activeSlotIndex =
    retakeSlot !== null ? retakeSlot : firstEmptyIndex === -1 ? null : firstEmptyIndex;

  // Bind WebRTC MediaStream to <video> safely.
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (stream && cameraEnabled) {
      videoEl.srcObject = stream;
      void videoEl.play().catch(() => {
        // AutoPlay is triggered via muted + playsInline attributes.
      });
    } else {
      videoEl.srcObject = null;
    }
  }, [stream, cameraEnabled]);

  const stopCaptureLoop = useCallback(() => {
    cancelledRef.current = true;
    setIsCapturing(false);
    setCountdown(null);
    setFlashActive(false);
    setJustCapturedPreview(null);
  }, []);

  // Stop active countdown if tab is hidden or component unmounts.
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        stopCaptureLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      cancelledRef.current = true;
    };
  }, [stopCaptureLoop]);

  const handleBack = () => {
    stopCaptureLoop();
    stopCamera();
    setRetakeSlot(null);
    setScreen('frames');
  };

  const handleSwitchMode = (nextSource: 'camera' | 'gallery') => {
    stopCaptureLoop();
    setNotice(null);
    if (nextSource === 'gallery') {
      stopCamera();
    }
    setCaptureSource(nextSource);
  };

  const runCaptureSequence = async (targetSlots: number[]) => {
    const videoEl = videoRef.current;
    if (!videoEl || videoEl.videoWidth === 0 || targetSlots.length === 0) {
      return;
    }

    cancelledRef.current = false;
    setNotice(null);
    setIsCapturing(true);

    for (let idx = 0; idx < targetSlots.length; idx++) {
      const slotIndex = targetSlots[idx];

      for (let sec = timerSeconds; sec >= 1; sec--) {
        if (cancelledRef.current) return;
        setCountdown(sec);
        await sleep(1000);
      }

      if (cancelledRef.current) return;
      setCountdown(null);

      if (screenFlashEnabled) {
        setFlashActive(true);
        await sleep(FLASH_LEAD_MS);
        if (cancelledRef.current) {
          setFlashActive(false);
          return;
        }
      }

      const activeVideo = videoRef.current;
      if (!activeVideo || activeVideo.videoWidth === 0) {
        setFlashActive(false);
        break;
      }

      const dataUrl = captureVideoFrame(activeVideo, mirrorEnabled);
      setPhotoSlot(slotIndex, {
        id: createPhotoId(),
        dataUrl,
        source: 'camera',
        mirrored: mirrorEnabled,
      });

      if (retakeSlot === slotIndex) {
        setRetakeSlot(null);
      }

      if (screenFlashEnabled) {
        await sleep(FLASH_HOLD_MS);
        setFlashActive(false);
      }

      if (idx < targetSlots.length - 1) {
        setJustCapturedPreview(dataUrl);
        await sleep(INTER_SHOT_PREVIEW_MS);
        if (cancelledRef.current) {
          setJustCapturedPreview(null);
          return;
        }
        setJustCapturedPreview(null);
      }
    }

    setIsCapturing(false);
  };

  const handleStartAutoShoot = () => {
    if (isCapturing || status !== 'ready') return;
    const emptySlots = photos
      .map((slot, index) => (slot === null ? index : -1))
      .filter((index) => index !== -1);
    if (emptySlots.length === 0) return;
    void runCaptureSequence(emptySlots);
  };

  const handleRetakeSingleSlot = () => {
    if (isCapturing || status !== 'ready' || retakeSlot === null) return;
    void runCaptureSequence([retakeSlot]);
  };

  const handleMultiFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const fileList = event.target.files;
    event.target.value = '';
    if (!fileList || fileList.length === 0) return;

    setNotice(null);
    const files = Array.from(fileList);

    const targetIndices = photos
      .map((slot, index) => (slot === null ? index : -1))
      .filter((index) => index !== -1);

    // If all 4 slots are already full, replace from slot 0 onward.
    const slotsToFill = targetIndices.length > 0 ? targetIndices : [0, 1, 2, 3];

    if (files.length > 4 || files.length > slotsToFill.length) {
      setNotice(t(locale, 'camera.tooManyFiles'));
    }

    const batch = files.slice(0, slotsToFill.length);
    for (let i = 0; i < batch.length; i++) {
      try {
        const dataUrl = await cropImageFile(batch[i]);
        setPhotoSlot(slotsToFill[i], {
          id: createPhotoId(),
          dataUrl,
          source: 'gallery',
          mirrored: false,
        });
      } catch {
        setNotice(t(locale, 'errors.invalidImageFile'));
      }
    }
    setRetakeSlot(null);
  };

  const handleSingleSlotFileChange = async (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    const slotIndex = replaceSlotTargetRef.current;
    replaceSlotTargetRef.current = null;
    if (!file || slotIndex === null) return;

    setNotice(null);
    try {
      const dataUrl = await cropImageFile(file);
      setPhotoSlot(slotIndex, {
        id: createPhotoId(),
        dataUrl,
        source: 'gallery',
        mirrored: false,
      });
      setRetakeSlot(null);
    } catch {
      setNotice(t(locale, 'errors.invalidImageFile'));
    }
  };

  const handleSlotClick = (index: number) => {
    if (isCapturing) return;
    if (captureSource === 'gallery') {
      replaceSlotTargetRef.current = index;
      singleSlotInputRef.current?.click();
      return;
    }
    if (photos[index] !== null) {
      setRetakeSlot(retakeSlot === index ? null : index);
    }
  };

  const handleProceedToStudio = () => {
    if (!allFilled || isCapturing) return;
    stopCamera();
    setRetakeSlot(null);
    setScreen('studio');
  };

  return (
    <section className="relative flex flex-1 flex-col gap-3 px-4 pt-1 pb-4 sm:px-8 lg:px-12 lg:pb-8">
      {/* Fullscreen white screen-flash overlay */}
      {flashActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 bg-white"
        />
      )}

      {/* Hidden file inputs for gallery multi-upload and single-slot replacement */}
      <input
        ref={multiUploadInputRef}
        type="file"
        multiple
        accept={ACCEPTED_IMAGE_INPUT}
        onChange={handleMultiFileChange}
        className="hidden"
        aria-hidden="true"
      />
      <input
        ref={singleSlotInputRef}
        type="file"
        accept={ACCEPTED_IMAGE_INPUT}
        onChange={handleSingleSlotFileChange}
        className="hidden"
        aria-hidden="true"
      />

      {/* Top row: Back + Title + Camera/Gallery mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--btn-secondary)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--bg-surface)] active:translate-y-[1px]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(locale, 'common.back')}</span>
          </button>

          <h1 className="font-sans text-xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-2xl">
            {t(locale, 'camera.title')}
          </h1>
        </div>

        <button
          type="button"
          onClick={() =>
            handleSwitchMode(cameraEnabled ? 'gallery' : 'camera')
          }
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-bezel)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-[background-color,transform] hover:bg-[var(--bg-outer)] active:translate-y-[1px] sm:text-sm"
        >
          {cameraEnabled ? (
            <>
              <Images className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t(locale, 'camera.switchToGallery')}</span>
            </>
          ) : (
            <>
              <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t(locale, 'camera.switchToCamera')}</span>
            </>
          )}
        </button>
      </div>

      {/* Permission gate or error fallback when in camera mode */}
      {cameraEnabled && (status === 'prompt' || status === 'requesting') && (
        <CameraPermissionCard
          requesting={status === 'requesting'}
          onAllow={() => void requestCamera()}
          onUseGallery={() => handleSwitchMode('gallery')}
        />
      )}

      {cameraEnabled && status === 'error' && errorKind && (
        <CameraErrorCard
          errorKind={errorKind}
          onRetry={() => void requestCamera()}
          onUseGallery={() => handleSwitchMode('gallery')}
        />
      )}

      {/* Main workspace: Gallery mode OR active Camera mode */}
      {(!cameraEnabled || status === 'ready') && (
        <div className="grid flex-1 grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-6">
          {/* Left stage: 17:12 Viewfinder (Camera) or Upload Drop Card (Gallery) */}
          <div className="flex flex-col gap-3 lg:col-span-7">
            {cameraEnabled ? (
              <div className="relative aspect-[17/12] w-full overflow-hidden rounded-2xl border-2 border-[var(--ink-primary)] bg-[var(--ink-primary)] shadow-[0_10px_28px_rgba(28,28,28,0.12)]">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`h-full w-full object-cover ${
                    mirrorEnabled ? '-scale-x-100' : ''
                  }`}
                />

                {/* Brief post-shot preview frame (1.2s between auto shots) */}
                {justCapturedPreview && (
                  <img
                    src={justCapturedPreview}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}

                {/* Countdown overlay */}
                {countdown !== null && (
                  <div
                    aria-live="assertive"
                    className="absolute inset-0 flex items-center justify-center bg-[var(--ink-primary)]/30"
                  >
                    <span className="font-pixel text-7xl text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)] sm:text-8xl">
                      {countdown}
                    </span>
                  </div>
                )}

                {/* Active slot indicator pill */}
                {activeSlotIndex !== null && (
                  <div className="font-pixel absolute top-3 left-3 rounded-lg bg-[var(--ink-primary)]/80 px-2.5 py-1 text-xs text-white">
                    ({activeSlotIndex + 1}/4)
                  </div>
                )}
              </div>
            ) : (
              <div className="flex aspect-[17/12] w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[var(--border-bezel)] bg-[var(--bg-surface)] p-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--mascot-fill)] text-[var(--ink-primary)]">
                  <Upload className="h-7 w-7" aria-hidden="true" />
                </div>

                <p className="max-w-sm text-xs leading-relaxed font-medium text-[var(--ink-muted)] sm:text-sm">
                  {t(locale, 'camera.galleryHint')}
                </p>

                <button
                  type="button"
                  onClick={() => multiUploadInputRef.current?.click()}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-bold text-[var(--ink-primary)] shadow-[0_4px_14px_rgba(28,28,28,0.1)] transition-[background-color,transform] hover:bg-[var(--accent-primary-hover)] active:translate-y-[1px]"
                >
                  <Images className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t(locale, 'camera.switchToGallery')}</span>
                </button>
              </div>
            )}

            {/* Inline gallery/file validation notice */}
            {notice && (
              <p
                role="status"
                className="rounded-lg border border-[var(--border-bezel)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] sm:text-sm"
              >
                {notice}
              </p>
            )}
          </div>

          {/* Right column: 4 thumbnails + camera controls + Proceed to Studio */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* Slot progress header */}
            <div className="flex items-center justify-between">
              <span
                className="font-pixel text-xs text-[var(--ink-primary)] sm:text-sm"
                aria-label={t(locale, 'camera.slotProgress', {
                  current: filledCount,
                })}
              >
                ({filledCount}/4)
              </span>
            </div>

            {/* 4 thumbnails: 4-across on mobile, 2x2 on desktop */}
            <div className="grid grid-cols-4 gap-2 lg:grid-cols-2 lg:gap-3">
              {photos.map((slot, index) => {
                const isTargeted = activeSlotIndex === index;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleSlotClick(index)}
                    aria-label={t(locale, 'camera.slotProgress', {
                      current: index + 1,
                    })}
                    className={`group relative aspect-[17/12] w-full cursor-pointer overflow-hidden rounded-xl border-2 bg-[var(--bg-surface)] transition-[border-color,box-shadow] ${
                      isTargeted
                        ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/40'
                        : 'border-[var(--border-subtle)] hover:border-[var(--border-bezel)]'
                    }`}
                  >
                    {slot ? (
                      <img
                        src={slot.dataUrl}
                        alt={t(locale, 'camera.slotProgress', {
                          current: index + 1,
                        })}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="font-pixel flex h-full w-full items-center justify-center text-xs text-[var(--ink-muted)]">
                        {index + 1}
                      </span>
                    )}

                    {slot && !isCapturing && (
                      <span className="absolute right-1.5 bottom-1.5 flex h-6 w-6 items-center justify-center rounded-md bg-[var(--ink-primary)]/75 text-white opacity-90 transition-opacity group-hover:opacity-100">
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Camera controls (Timer, Mirror, Flash, Shoot/Stop, Retake) */}
            {cameraEnabled && (
              <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {/* Timer 3 / 5 / 10 */}
                  <div
                    role="group"
                    aria-label={t(locale, 'camera.timer')}
                    className="inline-flex items-center gap-1 rounded-xl bg-[var(--bg-shell)] p-1"
                  >
                    <Timer
                      className="mx-1.5 h-4 w-4 text-[var(--ink-muted)]"
                      aria-hidden="true"
                    />
                    {TIMER_OPTIONS.map((sec) => {
                      const active = timerSeconds === sec;
                      return (
                        <button
                          key={sec}
                          type="button"
                          disabled={isCapturing}
                          aria-pressed={active}
                          onClick={() => setTimerSeconds(sec)}
                          className={`min-h-[36px] min-w-[38px] cursor-pointer rounded-lg px-2 font-pixel text-xs transition-colors disabled:opacity-50 ${
                            active
                              ? 'bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                              : 'text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]'
                          }`}
                        >
                          {sec}
                        </button>
                      );
                    })}
                  </div>

                  {/* Mirror & Screen Flash toggles */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isCapturing}
                      aria-pressed={mirrorEnabled}
                      onClick={() => setMirrorEnabled(!mirrorEnabled)}
                      className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50 ${
                        mirrorEnabled
                          ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-shell)] text-[var(--ink-primary)]'
                      }`}
                    >
                      <FlipHorizontal2
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{t(locale, 'camera.mirror')}</span>
                    </button>

                    <button
                      type="button"
                      disabled={isCapturing}
                      aria-pressed={screenFlashEnabled}
                      onClick={() =>
                        setScreenFlashEnabled(!screenFlashEnabled)
                      }
                      className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50 ${
                        screenFlashEnabled
                          ? 'border-[var(--ink-primary)] bg-[var(--mascot-accent)] text-[var(--ink-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-shell)] text-[var(--ink-primary)]'
                      }`}
                    >
                      <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t(locale, 'camera.flash')}</span>
                    </button>
                  </div>
                </div>

                {/* Primary shutter action: Stop, Retake Slot, or Start Auto-Shoot */}
                {isCapturing ? (
                  <button
                    type="button"
                    onClick={stopCaptureLoop}
                    className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--status-danger)] px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90 active:translate-y-[1px]"
                  >
                    <Square className="h-4 w-4 shrink-0 fill-current" aria-hidden="true" />
                    <span>{t(locale, 'camera.stopCapture')}</span>
                  </button>
                ) : retakeSlot !== null ? (
                  <button
                    type="button"
                    onClick={handleRetakeSingleSlot}
                    className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-bold text-[var(--ink-primary)] shadow-[0_4px_14px_rgba(28,28,28,0.1)] transition-[background-color,transform] hover:bg-[var(--accent-primary-hover)] active:translate-y-[1px]"
                  >
                    <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t(locale, 'camera.retakeSlot')}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={allFilled}
                    onClick={handleStartAutoShoot}
                    className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-bold text-[var(--ink-primary)] shadow-[0_4px_14px_rgba(28,28,28,0.1)] transition-[background-color,transform,opacity] hover:bg-[var(--accent-primary-hover)] active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t(locale, 'camera.startCapture')}</span>
                  </button>
                )}
              </div>
            )}

            {/* Next -> Studio button (active only when 4 slots filled) */}
            <button
              type="button"
              disabled={!allFilled || isCapturing}
              onClick={handleProceedToStudio}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--ink-primary)] px-5 py-2.5 text-sm font-bold text-[var(--bg-surface)] transition-[background-color,color,opacity,transform] hover:opacity-90 active:translate-y-[1px] disabled:cursor-not-allowed disabled:bg-[var(--btn-secondary)] disabled:text-[var(--ink-muted)] disabled:opacity-80"
            >
              <span>{t(locale, 'camera.nextStudio')}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
