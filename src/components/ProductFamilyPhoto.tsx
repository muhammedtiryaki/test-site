import type { ProductFamilyCard } from '../data/dynadaqData';
import { SmartImage } from './SmartImage';

// Pixel bounds of the hardware inside each transparent product photo.
const framing = {
  vr: { width: 1200, height: 800, left: 215, top: 44, right: 927, bottom: 782 },
  bps: { width: 1200, height: 1200, left: 238, top: 217, right: 904, bottom: 957 },
  vdl: { width: 1200, height: 1200, left: 219, top: 216, right: 913, bottom: 958 },
} satisfies Record<ProductFamilyCard['id'], Record<'width' | 'height' | 'left' | 'top' | 'right' | 'bottom', number>>;

const cardAspectRatio = 4 / 3;
const deviceHeightPercent = 85;

export function ProductFamilyPhoto({ family }: { family: ProductFamilyCard }) {
  const photo = framing[family.id];
  const scale = deviceHeightPercent / (photo.bottom - photo.top);
  const width = photo.width * scale / cardAspectRatio;
  const height = photo.height * scale;
  const left = 50 - ((photo.left + photo.right) / 2 / photo.width) * width;
  const top = 50 - ((photo.top + photo.bottom) / 2 / photo.height) * height;

  return (
    <div className="relative h-full w-full overflow-hidden bg-white">
      <div className="absolute"
        style={{ width: `${width}%`, height: `${height}%`, left: `${left}%`, top: `${top}%` }}>
        <SmartImage src={family.image} alt={family.title} className="h-full w-full object-contain" />
      </div>
    </div>
  );
}
