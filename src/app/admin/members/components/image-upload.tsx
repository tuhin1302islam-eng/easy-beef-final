'use client';

import { useState, ChangeEvent, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImageUploadProps {
  name: string;
  existingImageUrl?: string | null;
  onFileChange?: (file: File | null) => void;
}

export function ImageUpload({ name, existingImageUrl, onFileChange }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(existingImageUrl || null);
  const [fileName, setFileName] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      onFileChange?.(file);
    } else {
      onFileChange?.(null);
    }
  };

  const handleButtonClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <Avatar className="h-32 w-32 border-2 border-dashed">
        <AvatarImage src={preview || undefined} alt="Profile preview" className="object-cover" />
        <AvatarFallback className="bg-muted">
          <User className="h-16 w-16 text-muted-foreground" />
        </AvatarFallback>
      </Avatar>
      <Input
        id={name}
        name={name}
        type="file"
        ref={inputRef}
        className="hidden"
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/gif"
      />
      <Button variant="outline" type="button" onClick={handleButtonClick}>
          <div className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            <span>{fileName || 'Choose an image'}</span>
          </div>
        </Button>
    </div>
  );
}
