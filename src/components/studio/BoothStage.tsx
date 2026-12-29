import type Konva from 'konva';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from 'react';
import {
  Image as KonvaImage,
  Layer,
  Line,
  Rect,
  Stage,
  Text,
  Transformer,
} from 'react-konva';
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  FOOTER_CAPTION_MAX_WIDTH,
  getFrameById,
} from '../../config/frames';
import { STICKER_DEFAULT_SIZE } from '../../config/stickers';
import { loadHtmlImage, renderFilteredPhoto } from '../../lib/pixelFilters';
import {
  MAX_STICKER_SCALE,
  MIN_STICKER_SCALE,
  useBoothStore,
  type DoodleLine,
  type DoodleWidth,
  type StripFont,
} from '../../store/useBoothStore';
import { StickerNode } from './StickerNode';

export type StudioTab = 'frame' | 'filter' | 'sticker' | 'doodle' | 'text';

interface BoothStageProps {
  stageRef: RefObject<Konva.Stage | null>;
  displayScale: number;
  activeTab: StudioTab;
  doodleColor: string;
  doodleWidth: DoodleWidth;
}

function createLineId(): string {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `line-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function fitCaptionFontSize(
  text: string,
  fontFamily: StripFont,
  maxWidth: number,
  maxSize = 64,
  minSize = 34,
): number {
  if (!text || typeof document === 'undefined') return maxSize;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return maxSize;

  let size = maxSize;
  while (size > minSize) {
    ctx.font = `600 ${size}px "${fontFamily}", sans-serif`;
    if (ctx.measureText(text).width <= maxWidth) {
      return size;
    }
    size -= 2;
  }
  return minSize;
}

/**
 * Konva 6-layer composition stage locked to 1200x3600 design coordinates:
 * 1. Background fill
 * 2. 4 Filtered Photo Slots (pixel-manipulated, never filtered frame/stickers)
 * 3. Transparent-slot SVG Frame Overlay
 * 4. Doodle Pen Lines
 * 5. Interactive Stickers + Transformer
 * 6. Footer Date Stamp & Caption (Caveat / Fredoka)
 * Brand logo and mascot never appear inside <Stage> (R-04, R-05).
 */
export function BoothStage({
  stageRef,
  displayScale,
  activeTab,
  doodleColor,
  doodleWidth,
}: BoothStageProps) {
  const frameId = useBoothStore((s) => s.frameId);
  const photos = useBoothStore((s) => s.photos);
  const filterId = useBoothStore((s) => s.filterId);
  const stickers = useBoothStore((s) => s.stickers);
  const selectedStickerId = useBoothStore((s) => s.selectedStickerId);
  const doodles = useBoothStore((s) => s.doodles);
  const showDateStamp = useBoothStore((s) => s.showDateStamp);
  const sessionDate = useBoothStore((s) => s.sessionDate);
  const caption = useBoothStore((s) => s.caption);
  const stripFont = useBoothStore((s) => s.stripFont);

  const selectSticker = useBoothStore((s) => s.selectSticker);
  const updateSticker = useBoothStore((s) => s.updateSticker);
  const removeSticker = useBoothStore((s) => s.removeSticker);
  const addDoodle = useBoothStore((s) => s.addDoodle);

  const frame = getFrameById(frameId);
  const isDoodleMode = activeTab === 'doodle';

  const [frameImage, setFrameImage] = useState<HTMLImageElement | null>(null);
  const [filteredPhotos, setFilteredPhotos] = useState<
    (HTMLCanvasElement | HTMLImageElement | null)[]
  >([null, null, null, null]);
  const [draftLine, setDraftLine] = useState<DoodleLine | null>(null);

  const transformerRef = useRef<Konva.Transformer | null>(null);
  const stickerNodesRef = useRef<Map<string, Konva.Image>>(new Map());
  const drawingRef = useRef(false);
  const draftLineRef = useRef<DoodleLine | null>(null);

  // Redraw text layer once self-hosted fonts finish loading.
  useEffect(() => {
    let active = true;
    void document.fonts.ready.then(() => {
      if (active) {
        stageRef.current?.batchDraw();
      }
    });
    return () => {
      active = false;
    };
  }, [stripFont, stageRef]);

  // Load SVG frame overlay image cleanly when frameId changes.
  useEffect(() => {
    let active = true;
    void loadHtmlImage(frame.svgSrc).then((loaded) => {
      if (active) setFrameImage(loaded);
    });
    return () => {
      active = false;
    };
  }, [frame.svgSrc]);

  // Apply pixel-level color filters exclusively to the 4 photo slots.
  useEffect(() => {
    let active = true;
    const renderAll = async () => {
      const results = await Promise.all(
        photos.map((slot) =>
          slot ? renderFilteredPhoto(slot.dataUrl, filterId) : Promise.resolve(null),
        ),
      );
      if (active) {
        setFilteredPhotos(results);
      }
    };
    void renderAll();
    return () => {
      active = false;
    };
  }, [photos, filterId]);

  // Attach Transformer to active sticker node (hidden in doodle mode or when nothing is selected).
  useEffect(() => {
    const tr = transformerRef.current;
    if (!tr) return;

    if (!isDoodleMode && selectedStickerId) {
      const targetNode = stickerNodesRef.current.get(selectedStickerId);
      if (targetNode) {
        tr.nodes([targetNode]);
        tr.getLayer()?.batchDraw();
        return;
      }
    }
    tr.nodes([]);
    tr.getLayer()?.batchDraw();
  }, [selectedStickerId, isDoodleMode, stickers]);

  // Keyboard Delete / Backspace deletes selected sticker unless typing in an input.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Delete' && event.key !== 'Backspace') return;
      const activeEl = document.activeElement;
      if (
        activeEl &&
        (activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          (activeEl as HTMLElement).isContentEditable)
      ) {
        return;
      }
      if (selectedStickerId) {
        event.preventDefault();
        removeSticker(selectedStickerId);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStickerId, removeSticker]);

  const captionFontSize = useMemo(
    () =>
      fitCaptionFontSize(caption, stripFont, FOOTER_CAPTION_MAX_WIDTH, 64, 34),
    [caption, stripFont],
  );

  const registerStickerNode = (id: string, node: Konva.Image | null) => {
    if (node) {
      stickerNodesRef.current.set(id, node);
    } else {
      stickerNodesRef.current.delete(id);
    }
  };

  const getDesignPointer = (): { x: number; y: number } | null => {
    const stage = stageRef.current;
    if (!stage) return null;
    const pos = stage.getPointerPosition();
    if (!pos) return null;
    return {
      x: pos.x / displayScale,
      y: pos.y / displayScale,
    };
  };

  const handleStagePointerDown = (
    event: Konva.KonvaEventObject<MouseEvent | TouchEvent>,
  ) => {
    if (isDoodleMode) {
      selectSticker(null);
      const pt = getDesignPointer();
      if (!pt) return;
      drawingRef.current = true;
      const line: DoodleLine = {
        id: createLineId(),
        color: doodleColor,
        strokeWidth: doodleWidth,
        points: [pt.x, pt.y, pt.x, pt.y],
      };
      draftLineRef.current = line;
      setDraftLine(line);
      return;
    }

    if (event.target === event.target.getStage()) {
      selectSticker(null);
    }
  };

  const handleStagePointerMove = () => {
    if (!isDoodleMode || !drawingRef.current) return;
    const prev = draftLineRef.current;
    if (!prev) return;
    const pt = getDesignPointer();
    if (!pt) return;

    const len = prev.points.length;
    const lastX = prev.points[len - 2];
    const lastY = prev.points[len - 1];
    const dx = pt.x - lastX;
    const dy = pt.y - lastY;
    if (dx * dx + dy * dy < 4) {
      return;
    }

    const next: DoodleLine = {
      ...prev,
      points: [...prev.points, pt.x, pt.y],
    };
    draftLineRef.current = next;
    setDraftLine(next);
  };

  const finishDoodleStroke = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    const finished = draftLineRef.current;
    draftLineRef.current = null;
    setDraftLine(null);
    if (finished && finished.points.length >= 4) {
      addDoodle(finished);
    }
  };

  const stageWidth = Math.max(1, Math.round(CANVAS_WIDTH * displayScale));
  const stageHeight = Math.max(1, Math.round(CANVAS_HEIGHT * displayScale));
  const isTouchViewport =
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(pointer: coarse)').matches ||
      window.innerWidth < 768);
  const anchorSize = isTouchViewport ? 16 : 12;
  const minBoxSize = STICKER_DEFAULT_SIZE * MIN_STICKER_SCALE * displayScale;
  const maxBoxSize = STICKER_DEFAULT_SIZE * MAX_STICKER_SCALE * displayScale;

  return (
    <div
      style={{
        width: stageWidth,
        height: stageHeight,
        touchAction: isDoodleMode ? 'none' : 'pan-y',
      }}
      className="relative overflow-hidden rounded-xl shadow-[0_12px_32px_rgba(28,28,28,0.14)]"
    >
      <Stage
        ref={stageRef}
        width={stageWidth}
        height={stageHeight}
        scaleX={displayScale}
        scaleY={displayScale}
        onMouseDown={handleStagePointerDown}
        onMouseMove={handleStagePointerMove}
        onMouseUp={finishDoodleStroke}
        onMouseLeave={finishDoodleStroke}
        onTouchStart={handleStagePointerDown}
        onTouchMove={handleStagePointerMove}
        onTouchEnd={finishDoodleStroke}
      >
        {/* Layer 1: Background fill */}
        <Layer listening={false}>
          <Rect
            x={0}
            y={0}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            fill={frame.backgroundColor}
          />
        </Layer>

        {/* Layer 2: 4 Filtered Photo Slots */}
        <Layer listening={false}>
          {frame.slots.map((slot, index) => {
            const img = filteredPhotos[index];
            if (!img) return null;
            return (
              <KonvaImage
                key={index}
                image={img}
                x={slot.x}
                y={slot.y}
                width={slot.w}
                height={slot.h}
              />
            );
          })}
        </Layer>

        {/* Layer 3: Transparent-slot SVG Frame Overlay */}
        <Layer listening={false}>
          {frameImage && (
            <KonvaImage
              image={frameImage}
              x={0}
              y={0}
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
            />
          )}
        </Layer>

        {/* Layer 4: Doodle Pen Strokes */}
        <Layer listening={false}>
          {doodles.map((line) => (
            <Line
              key={line.id}
              points={line.points}
              stroke={line.color}
              strokeWidth={line.strokeWidth}
              lineCap="round"
              lineJoin="round"
              tension={0.4}
            />
          ))}
          {draftLine && (
            <Line
              points={draftLine.points}
              stroke={draftLine.color}
              strokeWidth={draftLine.strokeWidth}
              lineCap="round"
              lineJoin="round"
              tension={0.4}
            />
          )}
        </Layer>

        {/* Layer 5: Interactive Stickers & Transformer */}
        <Layer listening={!isDoodleMode}>
          {stickers.map((item) => (
            <StickerNode
              key={item.id}
              item={item}
              interactive={!isDoodleMode}
              onSelect={() => selectSticker(item.id)}
              onRegisterNode={registerStickerNode}
              onChange={updateSticker}
            />
          ))}
          <Transformer
            ref={transformerRef}
            rotateEnabled
            keepRatio
            enabledAnchors={[
              'top-left',
              'top-right',
              'bottom-left',
              'bottom-right',
            ]}
            anchorSize={anchorSize}
            anchorCornerRadius={4}
            anchorStroke="#1C1C1C"
            anchorStrokeWidth={1.5}
            anchorFill="#FFFFFF"
            borderStroke="#FF7A00"
            borderStrokeWidth={2}
            padding={4}
            rotateAnchorOffset={24}
            boundBoxFunc={(oldBox, newBox) => {
              if (
                Math.abs(newBox.width) < minBoxSize ||
                Math.abs(newBox.height) < minBoxSize ||
                Math.abs(newBox.width) > maxBoxSize ||
                Math.abs(newBox.height) > maxBoxSize
              ) {
                return oldBox;
              }
              return newBox;
            }}
          />
        </Layer>

        {/* Layer 6: Footer Date Stamp & Caption */}
        <Layer listening={false}>
          {showDateStamp && sessionDate && (
            <Text
              x={120}
              y={frame.dateY}
              width={FOOTER_CAPTION_MAX_WIDTH}
              text={sessionDate}
              fontFamily={stripFont}
              fontSize={48}
              fontStyle="600"
              fill={frame.footerTextColor}
              align="center"
            />
          )}
          {caption.trim().length > 0 && (
            <Text
              x={120}
              y={frame.captionY}
              width={FOOTER_CAPTION_MAX_WIDTH}
              text={caption}
              fontFamily={stripFont}
              fontSize={captionFontSize}
              fontStyle="700"
              fill={frame.footerTextColor}
              align="center"
              wrap="none"
            />
          )}
        </Layer>
      </Stage>
    </div>
  );
}
