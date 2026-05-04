import React, { useState, useRef } from 'react';
import { Upload, X, Video, FileCheck } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const VideoUploadField = ({ onUploadSuccess }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);
  const { toast } = useToast();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const handleFileSelect = (selectedFile) => {
    // Basic validation
    if (!selectedFile.type.includes('video/')) {
      toast({ variant: 'destructive', title: 'Invalid file type', description: 'Please upload a video file.' });
      return;
    }
    if (selectedFile.size > 100 * 1024 * 1024) {
      toast({ variant: 'destructive', title: 'File too large', description: 'Maximum file size is 100MB.' });
      return;
    }

    setFile(selectedFile);
    simulateUpload(selectedFile);
  };

  const simulateUpload = (selectedFile) => {
    setIsUploading(true);
    setProgress(0);
    
    // Simulate Supabase upload progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          // Return mock URL
          onUploadSuccess(`mock-storage-url-${Date.now()}.mp4`);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleClear = () => {
    setFile(null);
    setProgress(0);
    setIsUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    onUploadSuccess(null);
  };

  return (
    <div className="w-full">
      {!file ? (
        <div 
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 bg-gray-50'}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <p className="text-gray-600 font-medium mb-1">Drag and drop your video here</p>
          <p className="text-sm text-gray-500 mb-4">MP4, WebM, or Ogg (Max 100MB)</p>
          <button type="button" className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
            Browse Files
          </button>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept="video/mp4,video/webm,video/ogg"
            onChange={handleChange}
          />
        </div>
      ) : (
        <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="bg-blue-100 p-2 rounded-lg shrink-0">
                {isUploading ? <Video className="text-blue-600 h-6 w-6" /> : <FileCheck className="text-green-600 h-6 w-6" />}
              </div>
              <div className="truncate">
                <p className="font-medium text-gray-900 truncate">{file.name}</p>
                <p className="text-sm text-gray-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
              </div>
            </div>
            {!isUploading && (
              <button onClick={handleClear} type="button" className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-50 transition-colors">
                <X size={20} />
              </button>
            )}
          </div>
          
          {isUploading && (
            <div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 transition-all duration-200 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-right text-sm text-gray-500 mt-1">{progress}% Uploaded</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default VideoUploadField;