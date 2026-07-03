import { useRef } from 'react';
import { fileToDataUrl } from '../utils/fileUtils';

interface PhotoUploaderProps {
  onUpload: (photos: { dataUrl: string; name: string }[]) => void;
}

function PhotoUploader({ onUpload }: PhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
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

  return (
    <div className="upload-area" onClick={handleClick}>
      <p className="upload-text">Click to select</p>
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