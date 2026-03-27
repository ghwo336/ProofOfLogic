'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  selectedImage: File | null;
  onClearImage: () => void;
}

export default function ImageUploader({
  onImageSelect,
  selectedImage,
  onClearImage,
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      handleFile(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleFile = (file: File) => {
    onImageSelect(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleClear = () => {
    onClearImage();
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      {!selectedImage ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-3 border-dashed rounded-2xl p-16 text-center transition-all relative overflow-hidden ${
            isDragging
              ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-blue-50'
              : 'border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100 hover:from-purple-50 hover:to-blue-50'
          }`}
        >
          <div
            className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 transition-all ${
              isDragging
                ? 'bg-gradient-to-br from-purple-500 to-blue-500 scale-110'
                : 'bg-gradient-to-br from-purple-400 to-blue-400'
            }`}
          >
            <Upload className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-xl font-medium text-gray-800 mb-3">
            풀이 이미지 업로드
          </h3>
          <p className="text-gray-600 mb-6">
            드래그 앤 드롭 또는 클릭하여 업로드하세요
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload">
            <span className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl cursor-pointer hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl hover:scale-105">
              <ImageIcon className="w-6 h-6" />
              사진 선택하기
            </span>
          </label>
        </div>
      ) : (
        <div className="relative">
          <div className="border-3 border-purple-300 rounded-2xl overflow-hidden bg-white shadow-xl">
            {previewUrl && (
              <Image
                src={previewUrl}
                alt="Preview"
                width={800}
                height={600}
                className="w-full h-auto max-h-96 object-contain"
                unoptimized
              />
            )}
          </div>
          <button
            onClick={handleClear}
            className="absolute -top-3 -right-3 bg-gradient-to-br from-red-500 to-pink-500 text-white p-3 rounded-full hover:from-red-600 hover:to-pink-600 transition-all shadow-lg hover:scale-110"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="mt-4 text-center bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border-2 border-purple-200">
            <p className="text-gray-700">{selectedImage.name}</p>
          </div>
        </div>
      )}
    </div>
  );
}
