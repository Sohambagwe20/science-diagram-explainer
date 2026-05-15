import React, { useState } from 'react';
import { UploadCloud, X, Image as ImageIcon } from 'lucide-react';

const FileUpload = ({ onFileSelect }) => {
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      onFileSelect(file); 
    }
  };

  return (
    <div 
      className={`relative flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-3xl transition-all duration-300 ease-in-out ${
        isDragging ? 'border-blue-500 bg-blue-50 scale-[1.02]' : 'border-slate-300 bg-white hover:border-blue-400 hover:bg-slate-50 hover:shadow-lg'
      }`}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) {
          setPreview(URL.createObjectURL(file));
          onFileSelect(file);
        }
      }}
    >
      {!preview ? (
        <label className="cursor-pointer flex flex-col items-center text-center w-full">
          <div className="bg-blue-100 p-4 rounded-full mb-4 text-blue-600 shadow-inner">
            <UploadCloud size={40} strokeWidth={1.5} />
          </div>
          <span className="text-xl font-bold text-slate-700 mb-2">Drag & Drop your diagram</span>
          <span className="text-sm text-slate-500 font-medium">or <span className="text-blue-600 hover:underline">browse files</span> from your computer</span>
          <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
        </label>
      ) : (
        <div className="relative w-full max-w-md group">
          <img src={preview} alt="Preview" className="rounded-2xl shadow-xl border border-slate-200 w-full object-cover" />
          <div className="absolute inset-0 bg-black/40 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button 
              onClick={() => setPreview(null)} 
              className="bg-red-500 hover:bg-red-600 text-white rounded-full p-3 flex items-center gap-2 shadow-2xl transform hover:scale-105 transition-all"
            >
              <X size={20} /> Remove Image
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;