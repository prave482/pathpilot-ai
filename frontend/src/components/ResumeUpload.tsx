import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { Upload, FileText, CheckCircle } from "lucide-react";
import { useState, useCallback } from "react";

interface Props {
  onFileSelected: (file: File) => void;
  isUploading: boolean;
}

export default function ResumeUpload({ onFileSelected, isUploading }: Props) {
  const { theme } = useTheme();
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type === "application/pdf") {
        setSelectedFile(file);
        setError(null);
      } else {
        setError("Only PDF files are accepted. Please try again.");
      }
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.type === "application/pdf") {
        setSelectedFile(file);
        setError(null);
      } else {
        setError("Only PDF files are accepted. Please try again.");
      }
    }
  };

  const handleAnalyze = () => {
    if (selectedFile) {
      onFileSelected(selectedFile);
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative rounded-2xl border-2 border-dashed p-12 text-center transition-all ${
          isDragging
            ? "border-emerald-brand bg-emerald-brand/5"
            : theme === "dark"
            ? "border-white/[0.12] hover:border-white/[0.2] bg-navy-800/50"
            : "border-navy-200 hover:border-navy-300 bg-navy-50"
        }`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {isDragging && (
          <motion.div
            className="absolute inset-0 rounded-2xl border-2 border-emerald-brand"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}

        <div className="relative z-10">
          <div
            className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
              theme === "dark" ? "bg-emerald-brand/10" : "bg-emerald-brand/10"
            }`}
          >
            <Upload
              className={`w-8 h-8 ${
                isDragging ? "text-emerald-brand" : "text-emerald-brand"
              }`}
            />
          </div>

          <h3
            className={`text-lg font-semibold mb-2 ${
              theme === "dark" ? "text-navy-50" : "text-navy-900"
            }`}
          >
            {isDragging ? "Drop your resume here" : "Upload your resume"}
          </h3>
          <p
            className={`text-sm mb-4 ${
              theme === "dark" ? "text-navy-400" : "text-navy-500"
            }`}
          >
            Drag and drop your PDF here, or click to browse
          </p>

          <label
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm cursor-pointer transition-all active:scale-[0.97] ${
              theme === "dark"
                ? "bg-white/[0.08] hover:bg-white/[0.12] text-navy-50"
                : "bg-navy-100 hover:bg-navy-200 text-navy-900"
            }`}
          >
            <FileText className="w-4 h-4" />
            Choose File
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileInput}
              className="hidden"
            />
          </label>
        </div>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-center text-sm text-red-500"
        >
          {error}
        </motion.div>
      )}

      {selectedFile && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl p-6 ${
            theme === "dark" ? "bg-navy-800" : "bg-white shadow-sm border border-navy-100"
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-brand/10 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-emerald-brand" />
            </div>
            <div className="flex-1">
              <p
                className={`font-semibold ${
                  theme === "dark" ? "text-navy-50" : "text-navy-900"
                }`}
              >
                {selectedFile.name}
              </p>
              <p
                className={`text-sm ${
                  theme === "dark" ? "text-navy-400" : "text-navy-500"
                }`}
              >
                {(selectedFile.size / 1024).toFixed(1)} KB
              </p>
            </div>
            <button
              onClick={handleAnalyze}
              disabled={isUploading}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-brand to-emerald-dark text-white font-semibold text-sm hover:shadow-lg hover:shadow-emerald-brand/25 transition-all active:scale-[0.97] disabled:opacity-50"
            >
              {isUploading ? "Analyzing..." : "Analyze"}
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
