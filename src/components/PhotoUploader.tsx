import { useRef, useState } from 'react';
import { fileToDataUrl } from '../utils/fileUtils';

interface PhotoUploaderProps {
  onUpload: (photos: { dataUrl: string; name: string }[]) => void;
}

function PhotoUploader({ onUpload }: PhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const processFiles = async (files: File[]) => {
    const photos = await Promise.all(
      files.map(async (file) => ({
        dataUrl: await fileToDataUrl(file),
        name: file.name,
      }))
    );
    onUpload(photos);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    processFiles(files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      processFiles(files);
    }
  };

  return (
    <div
      className={`upload-area${dragOver ? ' drag-over' : ''}`}
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <p className="upload-text">
        {dragOver ? 'Отпустите для загрузки' : 'Click to select или перетащите файлы'}
      </p>
      <input
        ref={inputRef}
        type="file"
        className="file-input"
        accept="image/*"
        multiple
        onChange={handleChange}
      />
    </div>
  );
}

export default PhotoUploader;