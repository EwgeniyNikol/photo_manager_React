import { PhotoItem as PhotoItemType } from '../types/photo';

interface PhotoItemProps {
  photo: PhotoItemType;
  onRemove: (id: string) => void;
}

function PhotoItem({ photo, onRemove }: PhotoItemProps) {
  return (
    <div className="preview-item">
      <img className="preview-image" src={photo.dataUrl} alt={photo.name} />
      <button className="remove-btn" onClick={() => onRemove(photo.id)}>
        ✘
      </button>
    </div>
  );
}

export default PhotoItem;