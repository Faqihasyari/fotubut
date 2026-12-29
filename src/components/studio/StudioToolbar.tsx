import {
  Ban,
  Check,
  LayoutGrid,
  Pencil,
  RotateCcw,
  SlidersHorizontal,
  Sticker,
  Trash2,
  Type,
  Undo2,
} from 'lucide-react';
import { useState } from 'react';
import { FILTER_PRESETS } from '../../config/filters';
import { FRAMES } from '../../config/frames';
import {
  buildPresetStickers,
  DOODLE_BRUSH_WIDTHS,
  DOODLE_COLORS,
  STICKER_CATEGORIES,
  STICKER_PRESETS,
  STICKERS,
  type StickerCategory,
} from '../../config/stickers';
import { t, type TranslationKey } from '../../i18n/translations';
import {
  MAX_CAPTION_CODEPOINTS,
  MAX_STICKERS,
  useBoothStore,
  type DoodleWidth,
  type StripFont,
} from '../../store/useBoothStore';
import type { StudioTab } from './BoothStage';

const TABS: readonly {
  id: StudioTab;
  labelKey: TranslationKey;
  Icon: typeof LayoutGrid;
}[] = [
  { id: 'frame', labelKey: 'editor.tabFrame', Icon: LayoutGrid },
  { id: 'filter', labelKey: 'editor.tabFilter', Icon: SlidersHorizontal },
  { id: 'sticker', labelKey: 'editor.tabSticker', Icon: Sticker },
  { id: 'doodle', labelKey: 'editor.tabDoodle', Icon: Pencil },
  { id: 'text', labelKey: 'editor.tabText', Icon: Type },
];

const STRIP_FONTS: readonly StripFont[] = ['Caveat', 'Fredoka'];

interface StudioToolbarProps {
  activeTab: StudioTab;
  onTabChange: (tab: StudioTab) => void;
  doodleColor: string;
  onDoodleColorChange: (hex: string) => void;
  doodleWidth: DoodleWidth;
  onDoodleWidthChange: (width: DoodleWidth) => void;
  onAddSticker: (stickerId: string) => void;
  onRetakeSlot: (slotIndex: number) => void;
}

/**
 * 5-tab editing toolbar for StudioScreen: Frame (+ retake per slot),
 * Filter, Sticker (max 30), Doodle Pen (8 colors, 3 sizes, undo, clear confirm),
 * and Text (date stamp toggle, max 24 code-point caption, Caveat/Fredoka).
 */
export function StudioToolbar({
  activeTab,
  onTabChange,
  doodleColor,
  onDoodleColorChange,
  doodleWidth,
  onDoodleWidthChange,
  onAddSticker,
  onRetakeSlot,
}: StudioToolbarProps) {
  const locale = useBoothStore((s) => s.locale);
  const frameId = useBoothStore((s) => s.frameId);
  const photos = useBoothStore((s) => s.photos);
  const filterId = useBoothStore((s) => s.filterId);
  const stickers = useBoothStore((s) => s.stickers);
  const activeStickerPresetId = useBoothStore((s) => s.activeStickerPresetId);
  const selectedStickerId = useBoothStore((s) => s.selectedStickerId);
  const doodles = useBoothStore((s) => s.doodles);
  const showDateStamp = useBoothStore((s) => s.showDateStamp);
  const sessionDate = useBoothStore((s) => s.sessionDate);
  const caption = useBoothStore((s) => s.caption);
  const stripFont = useBoothStore((s) => s.stripFont);

  const setFrameId = useBoothStore((s) => s.setFrameId);
  const setFilterId = useBoothStore((s) => s.setFilterId);
  const applyStickerPreset = useBoothStore((s) => s.applyStickerPreset);
  const removeSticker = useBoothStore((s) => s.removeSticker);
  const undoDoodle = useBoothStore((s) => s.undoDoodle);
  const clearDoodles = useBoothStore((s) => s.clearDoodles);
  const setShowDateStamp = useBoothStore((s) => s.setShowDateStamp);
  const setCaption = useBoothStore((s) => s.setCaption);
  const setStripFont = useBoothStore((s) => s.setStripFont);

  const [confirmClearDoodles, setConfirmClearDoodles] = useState(false);
  const [stickerCategory, setStickerCategory] = useState<
    'all' | StickerCategory
  >('all');

  const captionLength = Array.from(caption).length;
  const stickerFull = stickers.length >= MAX_STICKERS;

  const visiblePresets =
    stickerCategory === 'all'
      ? STICKER_PRESETS
      : STICKER_PRESETS.filter((preset) => preset.category === stickerCategory);
  const visibleStickers =
    stickerCategory === 'all'
      ? STICKERS
      : STICKERS.filter((sticker) => sticker.category === stickerCategory);

  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 shadow-[0_8px_24px_rgba(28,28,28,0.06)] sm:p-4">
      {/* Tab navigation */}
      <div
        role="tablist"
        aria-label={t(locale, 'editor.title')}
        className="grid grid-cols-5 gap-1 rounded-xl bg-[var(--bg-shell)] p-1"
      >
        {TABS.map(({ id, labelKey, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setConfirmClearDoodles(false);
                onTabChange(id);
              }}
              className={`flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1.5 text-[10px] font-semibold transition-colors sm:text-xs ${
                active
                  ? 'bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                  : 'text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]/70'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{t(locale, labelKey)}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Frame & Retake per slot */}
      {activeTab === 'frame' && (
        <div role="tabpanel" className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2">
            {FRAMES.map((frame) => {
              const selected = frame.id === frameId;
              return (
                <button
                  key={frame.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFrameId(frame.id)}
                  className={`flex min-h-[46px] cursor-pointer items-center justify-between gap-2 rounded-xl border-2 px-3 py-2 text-left text-xs font-bold transition-colors sm:text-sm ${
                    selected
                      ? 'border-[var(--ink-primary)] bg-[var(--bg-outer)] ring-2 ring-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-bezel)]'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: frame.accentColor }}
                      className="h-4 w-4 shrink-0 rounded-full border border-[var(--ink-primary)]/40"
                    />
                    <span className="truncate text-[var(--ink-primary)]">
                      {t(locale, frame.nameKey)}
                    </span>
                  </span>
                  {selected && (
                    <Check
                      className="h-4 w-4 shrink-0 text-[var(--ink-primary)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-3">
            <p className="mb-2 text-xs font-semibold text-[var(--ink-muted)]">
              {t(locale, 'camera.retakeSlot')}
            </p>
            <div className="grid grid-cols-4 gap-2">
              {photos.map((slot, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => onRetakeSlot(index)}
                  aria-label={`${t(locale, 'camera.retakeSlot')} (${index + 1}/4)`}
                  className="group relative aspect-[17/12] cursor-pointer overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-shell)]"
                >
                  {slot && (
                    <img
                      src={slot.dataUrl}
                      alt={t(locale, 'camera.slotProgress', {
                        current: index + 1,
                      })}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <span className="absolute inset-0 flex items-center justify-center bg-[var(--ink-primary)]/35 text-white opacity-90 transition-opacity group-hover:bg-[var(--ink-primary)]/55">
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Pixel Color Filters */}
      {activeTab === 'filter' && (
        <div role="tabpanel" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {FILTER_PRESETS.map((preset) => {
            const active = filterId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilterId(preset.id)}
                className={`flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl border-2 px-3 py-2 text-left text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? 'border-[var(--ink-primary)] bg-[var(--bg-outer)] ring-2 ring-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-bezel)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: preset.swatchColor }}
                  className="h-4 w-4 shrink-0 rounded-full border border-[var(--ink-primary)]/40"
                />
                <span className="truncate text-[var(--ink-primary)]">
                  {t(locale, preset.nameKey)}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Tab 3: Category Filter + Sticker Presets + Manual Stickers (max 30) */}
      {activeTab === 'sticker' && (
        <div role="tabpanel" className="flex min-w-0 flex-col gap-3">
          {/* Compact Category Filter Chips */}
          <div
            role="group"
            aria-label={t(locale, 'stickers.categoriesLabel')}
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            {STICKER_CATEGORIES.map((category) => {
              const active = stickerCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStickerCategory(category.id)}
                  className={`min-h-[34px] shrink-0 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                      : 'bg-[var(--bg-shell)] text-[var(--ink-primary)] hover:bg-[var(--bg-outer)]'
                  }`}
                >
                  {t(locale, category.labelKey)}
                </button>
              );
            })}
          </div>

          {/* 1-Click Sticker Presets */}
          <div className="flex flex-col gap-1.5 border-b border-[var(--border-subtle)] pb-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--ink-primary)]">
                {t(locale, 'stickers.presetsLabel')}
              </span>
              <span className="font-pixel shrink-0 rounded-md bg-[var(--bg-shell)] px-2 py-0.5 text-[11px] text-[var(--ink-primary)]">
                {stickers.length}/{MAX_STICKERS}
              </span>
            </div>

            <div
              role="group"
              aria-label={t(locale, 'stickers.presetsLabel')}
              className="flex items-center gap-1.5 overflow-x-auto pb-1"
            >
              <button
                type="button"
                aria-pressed={activeStickerPresetId === null && stickers.length === 0}
                onClick={() => applyStickerPreset(null, [])}
                className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-bezel)] bg-[var(--bg-outer)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
              >
                <Ban className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                <span>{t(locale, 'stickers.presetNone')}</span>
              </button>

              {visiblePresets.map((preset) => {
                const active = activeStickerPresetId === preset.id;
                const label = t(locale, preset.labelKey);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={active}
                    aria-label={label}
                    onClick={() =>
                      applyStickerPreset(preset.id, buildPresetStickers(preset))
                    }
                    className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border-2 px-2.5 py-1 text-xs font-bold transition-colors ${
                      active
                        ? 'border-[var(--ink-primary)] bg-[var(--bg-outer)] text-[var(--ink-primary)] ring-2 ring-[var(--accent-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-bezel)]'
                    }`}
                  >
                    <img
                      src={preset.iconSrc}
                      alt=""
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 object-contain"
                    />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs font-medium text-[var(--ink-muted)]">
            {t(locale, stickerFull ? 'editor.stickerLimit' : 'stickers.hint')}
          </p>

          <div className="grid max-h-[220px] grid-cols-4 gap-2 overflow-y-auto pr-0.5 sm:grid-cols-6">
            {visibleStickers.map((sticker) => (
              <button
                key={sticker.id}
                type="button"
                disabled={stickerFull}
                onClick={() => onAddSticker(sticker.id)}
                aria-label={t(locale, sticker.labelKey)}
                className="flex aspect-square min-h-[48px] cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-outer)] p-2 transition-transform hover:border-[var(--ink-primary)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <img
                  src={sticker.src}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-contain"
                />
              </button>
            ))}
          </div>

          {selectedStickerId && (
            <button
              type="button"
              onClick={() => removeSticker(selectedStickerId)}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--status-danger)] px-4 py-2 text-sm font-bold text-white transition-opacity hover:opacity-90 active:translate-y-[1px]"
            >
              <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t(locale, 'editor.deleteSticker')}</span>
            </button>
          )}
        </div>
      )}

      {/* Tab 4: Doodle Pen (8 colors, 3 sizes, Undo, Clear with confirm) */}
      {activeTab === 'doodle' && (
        <div role="tabpanel" className="flex flex-col gap-3.5">
          {/* 8 colors */}
          <div className="grid grid-cols-8 gap-1.5 sm:gap-2">
            {DOODLE_COLORS.map((color) => {
              const active = doodleColor === color.hex;
              return (
                <button
                  key={color.hex}
                  type="button"
                  aria-label={t(locale, color.labelKey)}
                  aria-pressed={active}
                  onClick={() => onDoodleColorChange(color.hex)}
                  style={{ backgroundColor: color.hex }}
                  className={`aspect-square min-h-[38px] w-full cursor-pointer rounded-full border-2 transition-transform active:scale-95 ${
                    active
                      ? 'scale-105 border-[var(--ink-primary)] ring-2 ring-[var(--accent-primary)] ring-offset-2'
                      : 'border-[var(--border-bezel)]'
                  }`}
                />
              );
            })}
          </div>

          {/* 3 brush sizes */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[var(--ink-muted)]">
              {t(locale, 'editor.doodleSize')}
            </span>
            <div
              role="group"
              aria-label={t(locale, 'editor.doodleSize')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--bg-shell)] p-1"
            >
              {DOODLE_BRUSH_WIDTHS.map((width) => {
                const active = doodleWidth === width;
                const dotSize = width === 8 ? 6 : width === 16 ? 11 : 16;
                return (
                  <button
                    key={width}
                    type="button"
                    aria-label={`${t(locale, 'editor.doodleSize')} ${width}`}
                    aria-pressed={active}
                    onClick={() => onDoodleWidthChange(width)}
                    className={`flex h-9 w-11 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                      active
                        ? 'bg-[var(--ink-primary)] text-[var(--bg-surface)]'
                        : 'text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      style={{ width: dotSize, height: dotSize }}
                      className="rounded-full bg-current"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Undo & Clear All */}
          {!confirmClearDoodles ? (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={doodles.length === 0}
                onClick={undoDoodle}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[var(--btn-secondary)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-shell)] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
              >
                <Undo2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(locale, 'editor.doodleUndo')}</span>
              </button>

              <button
                type="button"
                disabled={doodles.length === 0}
                onClick={() => setConfirmClearDoodles(true)}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[var(--status-danger)]/40 bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--status-danger)] transition-colors hover:bg-[var(--status-danger)]/10 disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
              >
                <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(locale, 'editor.doodleClear')}</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2 rounded-xl border border-[var(--status-danger)]/40 bg-[var(--status-danger)]/8 p-3">
              <p className="text-xs font-semibold text-[var(--ink-primary)]">
                {t(locale, 'editor.doodleClearConfirm')}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    clearDoodles();
                    setConfirmClearDoodles(false);
                  }}
                  className="min-h-[40px] cursor-pointer rounded-lg bg-[var(--status-danger)] px-3 py-1.5 text-xs font-bold text-white"
                >
                  {t(locale, 'common.confirm')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearDoodles(false)}
                  className="min-h-[40px] cursor-pointer rounded-lg bg-[var(--btn-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)]"
                >
                  {t(locale, 'common.cancel')}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 5: Date Stamp & Caption (max 24 code points, Caveat / Fredoka) */}
      {activeTab === 'text' && (
        <div role="tabpanel" className="flex flex-col gap-3.5">
          {/* Date Stamp toggle */}
          <div className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-outer)] px-3.5 py-2.5">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-[var(--ink-primary)] sm:text-sm">
                {t(locale, 'editor.dateToggle')}
              </span>
              {sessionDate && (
                <span className="font-pixel text-[11px] text-[var(--ink-muted)]">
                  {sessionDate}
                </span>
              )}
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={showDateStamp}
              aria-label={t(locale, 'editor.dateToggle')}
              onClick={() => setShowDateStamp(!showDateStamp)}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 border-[var(--ink-primary)] transition-colors ${
                showDateStamp
                  ? 'bg-[var(--accent-primary)]'
                  : 'bg-[var(--btn-secondary)]'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-[var(--ink-primary)] transition-transform ${
                  showDateStamp ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Caption input */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="fotubut-caption-input"
                className="text-xs font-bold text-[var(--ink-primary)] sm:text-sm"
              >
                {t(locale, 'editor.captionLabel')}
              </label>
              <span className="font-pixel text-[11px] text-[var(--ink-muted)]">
                {captionLength}/{MAX_CAPTION_CODEPOINTS}
              </span>
            </div>
            <input
              id="fotubut-caption-input"
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder={t(locale, 'editor.captionPlaceholder')}
              className="min-h-[44px] w-full rounded-xl border-2 border-[var(--border-bezel)] bg-[var(--bg-outer)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink-primary)] focus:outline-none"
            />
          </div>

          {/* Font choice: Caveat or Fredoka */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-bold text-[var(--ink-primary)] sm:text-sm">
              {t(locale, 'editor.fontLabel')}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {STRIP_FONTS.map((font) => {
                const active = stripFont === font;
                return (
                  <button
                    key={font}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStripFont(font)}
                    className={`min-h-[44px] cursor-pointer rounded-xl border-2 px-3 py-2 text-base font-bold transition-colors ${
                      font === 'Caveat' ? 'font-caveat text-xl' : 'font-fredoka'
                    } ${
                      active
                        ? 'border-[var(--ink-primary)] bg-[var(--bg-outer)] ring-2 ring-[var(--accent-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-bezel)]'
                    }`}
                  >
                    {font}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
