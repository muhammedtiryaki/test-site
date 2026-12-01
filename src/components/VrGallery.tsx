import { ProductGallery, type GalleryVariant } from './ProductGallery';

const base = import.meta.env.BASE_URL + 'dynadaq/';
const variants: GalleryVariant[] = [
  { id: '800', label: '800 mAh', images: [1, 2, 3, 4].map((n) => base + `vr-800mah-${n}.webp`) },
  { id: '1600', label: '1,600 mAh', images: [1, 2, 3, 4].map((n) => base + `vr-1600mah-${n}.webp`) },
];

export function VrGallery() {
  return <ProductGallery name="VR" variants={variants} large />;
}
