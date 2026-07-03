import { useState } from 'react';
import { PhotoItem } from './types/photo';
import { placeholderPhotos } from './utils/placeholderPhotos';
import PhotoUploader from './components/PhotoUploader';
import PhotoGrid from './components/PhotoGrid';
import './style.css';

function App() {
  const [photos, setPhotos] = useState<PhotoItem[]>(placeholderPhotos);

  const handleUpload = (newPhotos: { dataUrl: string; name: string }[]) => {
    const items: PhotoItem[] = newPhotos.map((p) => ({
      id: Date.now().toString() + Math.random().toString(),
      dataUrl: p.dataUrl,
      name: p.name,
    }));
    setPhotos((prev) => [...prev, ...items]);
  };

  const handleRemove = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="photo-manager">
      <h1 className="title">Менеджер фото</h1>
      <p className="subtitle">Загружайте и управляйте вашими изображениями</p>
      <PhotoUploader onUpload={handleUpload} />
      <PhotoGrid photos={photos} onRemove={handleRemove} />
    </div>
  );
}

export default App;