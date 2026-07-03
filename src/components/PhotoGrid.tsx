import { PhotoItem as PhotoItemType } from '../types/photo';
import PhotoItem from './PhotoItem';

interface PhotoGridProps {
  photos: PhotoItemType[];
  onRemove: (id: string) => void;
}

function PhotoGrid({ photos, onRemove }: PhotoGridProps) {
  if (photos.length === 0) {
    return null;
  }

  return (
    <div className="preview-grid">
      {photos.map((photo) => (
        <PhotoItem key={photo.id} photo={photo} onRemove={onRemove} />
      ))}
    </div>
  );
}

export default PhotoGrid;