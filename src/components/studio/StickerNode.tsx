import type Konva from 'konva';
import { useEffect, useState } from 'react';
import { Image as KonvaImage } from 'react-konva';
import { CANVAS_HEIGHT, CANVAS_WIDTH } from '../../config/frames';
import { getStickerById, STICKER_DEFAULT_SIZE } from '../../config/stickers';
import { loadHtmlImage } from '../../lib/pixelFilters';
import {
  MAX_STICKER_SCALE,
  MIN_STICKER_SCALE,
  type StickerItem,
} from '../../store/useBoothStore';

interface StickerNodeProps {
  item: StickerItem;
  interactive: boolean;
  onSelect: (node: Konva.Image) => void;
  onRegisterNode: (id: string, node: Konva.Image | null) => void;
  onChange: (
    id: string,
    patch: Partial<Omit<StickerItem, 'id' | 'stickerId'>>,
  ) => void;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Draggable, rotatable, scalable sticker node in 1200x3600 design coordinates.
 */
export function StickerNode({
  item,
  interactive,
  onSelect,
  onRegisterNode,
  onChange,
}: StickerNodeProps) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const stickerConfig = getStickerById(item.stickerId);

  useEffect(() => {
    if (!stickerConfig) return;
    let active = true;
    void loadHtmlImage(stickerConfig.src).then((loaded) => {
      if (active) setImage(loaded);
    });
    return () => {
      active = false;
    };
  }, [stickerConfig]);

  if (!image) return null;

  const halfSize = STICKER_DEFAULT_SIZE / 2;

  return (
    <KonvaImage
      ref={(node) => onRegisterNode(item.id, node)}
      image={image}
      x={item.x}
      y={item.y}
      width={STICKER_DEFAULT_SIZE}
      height={STICKER_DEFAULT_SIZE}
      offsetX={halfSize}
      offsetY={halfSize}
      scaleX={item.scaleX}
      scaleY={item.scaleY}
      rotation={item.rotation}
      draggable={interactive}
      listening={interactive}
      onClick={(e) => {
        e.cancelBubble = true;
        onSelect(e.target as Konva.Image);
      }}
      onTap={(e) => {
        e.cancelBubble = true;
        onSelect(e.target as Konva.Image);
      }}
      onDragStart={(e) => {
        onSelect(e.target as Konva.Image);
      }}
      onDragEnd={(e) => {
        onChange(item.id, {
          x: clamp(e.target.x(), 0, CANVAS_WIDTH),
          y: clamp(e.target.y(), 0, CANVAS_HEIGHT),
        });
      }}
      onTransformEnd={(e) => {
        const node = e.target as Konva.Image;
        const clampedScaleX = clamp(
          node.scaleX(),
          MIN_STICKER_SCALE,
          MAX_STICKER_SCALE,
        );
        const clampedScaleY = clamp(
          node.scaleY(),
          MIN_STICKER_SCALE,
          MAX_STICKER_SCALE,
        );
        node.scaleX(clampedScaleX);
        node.scaleY(clampedScaleY);

        onChange(item.id, {
          x: clamp(node.x(), 0, CANVAS_WIDTH),
          y: clamp(node.y(), 0, CANVAS_HEIGHT),
          scaleX: clampedScaleX,
          scaleY: clampedScaleY,
          rotation: node.rotation(),
        });
      }}
    />
  );
}
