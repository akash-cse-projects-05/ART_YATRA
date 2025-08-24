import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileImage, Sparkles, CheckCircle, AlertCircle } from "lucide-react";

interface FileUploadProps {
  onImageUpload: (imageData: string) => void;
}

export default function FileUpload({ onImageUpload }: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    setUploadStatus('idle');
    setErrorMessage('');

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Please select an image file (JPG, PNG, GIF)');
      setUploadStatus('error');
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      setErrorMessage('File size must be less than 10MB');
      setUploadStatus('error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        onImageUpload(e.target.result as string);
        setUploadStatus('success');
        setTimeout(() => setUploadStatus('idle'), 2000);
      }
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read the file. Please try again.');
      setUploadStatus('error');
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-6">
      <div
        className={`upload-zone rounded-2xl p-12 text-center bg-gradient-to-br from-orange-50 to-white cursor-pointer transition-all duration-300 border-2 ${
          isDragOver ? 'drag-over border-orange-400' : 'border-dashed border-orange-300'
        } ${uploadStatus === 'success' ? 'border-green-400 bg-green-50' : ''} ${
          uploadStatus === 'error' ? 'border-red-400 bg-red-50' : ''
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={triggerFileInput}
        data-testid="upload-zone"
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleFileInputChange}
          data-testid="input-file"
        />
        
        <div className="relative mb-6">
          {uploadStatus === 'success' ? (
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-full">
              <CheckCircle className="text-white" size={40} />
            </div>
          ) : uploadStatus === 'error' ? (
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-red-500 to-red-600 rounded-full">
              <AlertCircle className="text-white" size={40} />
            </div>
          ) : (
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full relative">
              <FileImage className="text-white" size={40} />
              <Sparkles className="absolute -top-2 -right-2 text-yellow-300" size={20} />
            </div>
          )}
        </div>

        {uploadStatus === 'success' ? (
          <>
            <h3 className="text-2xl font-display font-bold text-green-800 mb-3">
              File Uploaded Successfully!
            </h3>
            <p className="text-green-600 text-lg">
              Your artwork is ready for classification
            </p>
          </>
        ) : uploadStatus === 'error' ? (
          <>
            <h3 className="text-2xl font-display font-bold text-red-800 mb-3">
              Upload Failed
            </h3>
            <p className="text-red-600 text-lg">
              {errorMessage}
            </p>
          </>
        ) : (
          <>
            <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
              {isDragOver ? 'Drop your artwork here!' : 'Upload Your Artwork'}
            </h3>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {isDragOver 
                ? 'Release to upload your image' 
                : 'Drag and drop your artwork image here, or click to browse from your device'
              }
            </p>
            
            <Button 
              className="btn-enhanced bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              data-testid="button-choose-image"
            >
              <Upload className="mr-3" size={20} />
              Choose Image
            </Button>
          </>
        )}
        
        {uploadStatus === 'idle' && (
          <div className="mt-8 p-4 bg-white/50 rounded-xl border border-orange-200">
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>JPG, PNG, GIF</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Max 10MB</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>High Quality</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Upload tips */}
      {uploadStatus === 'idle' && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
            <Sparkles className="mr-2 text-blue-600" size={16} />
            Tips for Best Results
          </h4>
          <ul className="text-sm text-blue-800 space-y-2">
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              Use clear, well-lit images of the artwork
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              Ensure the entire artwork is visible in the frame
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              Avoid blurry or low-resolution images
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              Our AI works best with traditional Indian art styles
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
