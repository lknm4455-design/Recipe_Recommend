import React, { useState, useRef } from 'react';
import { Camera, Upload, X, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

interface ImageUploadProps {
  onImageUpload: (file: File, imageUrl: string) => void;
  onReset?: () => void;
  isLoading?: boolean;
}

export function ImageUpload({ onImageUpload, onReset, isLoading }: ImageUploadProps) {
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);
      onImageUpload(file, imageUrl);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setDragOver(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const clearPreview = () => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  };

  const handleReset = () => {
    clearPreview();
    onReset?.();
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card 
        className={`transition-all duration-200 ${
          dragOver ? 'border-orange-400 bg-orange-50' : 'border-gray-200'
        } ${isLoading ? 'opacity-60' : ''}`}
      >
        <CardContent className="p-8">
          {preview ? (
            <div className="space-y-4">
              <div className="relative">
                <img 
                  src={preview} 
                  alt="업로드된 이미지" 
                  className="w-full max-h-64 object-cover rounded-lg"
                />
                <Button
                  onClick={clearPreview}
                  variant="destructive"
                  size="sm"
                  className="absolute top-2 right-2"
                  disabled={isLoading}
                >
                  <X className="h-4 w-4" />
                </Button>
                {isLoading && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                    <div className="text-white">재료 분석 중...</div>
                  </div>
                )}
              </div>
              
              <div className="flex justify-center">
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="inline-flex items-center space-x-2"
                  disabled={isLoading}
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>처음부터 다시 시작</span>
                </Button>
              </div>
            </div>
          ) : (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-orange-400 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex justify-center">
                  <Upload className="h-12 w-12 text-gray-400" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    식재료 사진을 업로드하세요
                  </h3>
                  <p className="text-gray-500 mb-4">
                    냉장고에 있는 재료들을 사진으로 찍거나 파일을 드래그하여 업로드하세요
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button
                      onClick={() => cameraInputRef.current?.click()}
                      className="inline-flex items-center space-x-2"
                      disabled={isLoading}
                    >
                      <Camera className="h-4 w-4" />
                      <span>사진 찍기</span>
                    </Button>
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      variant="outline"
                      className="inline-flex items-center space-x-2"
                      disabled={isLoading}
                    >
                      <Upload className="h-4 w-4" />
                      <span>파일 선택</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}