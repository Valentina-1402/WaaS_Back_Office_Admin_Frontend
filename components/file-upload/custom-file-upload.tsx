import { X } from "lucide-react";
import Image from "next/image";
import React, {
  ChangeEvent,
  Dispatch,
  DragEvent,
  SetStateAction,
  useRef,
  useState,
} from "react";
import { PiFolderPlus, PiPaperclip } from "react-icons/pi";
import docsupload from "@/app/assets/docsupload.svg";
import { FileData } from "@/types";
import { formatFileSize, simulateFileUpload } from "@/utils/helpers";

interface CustomFileUploadProps {
  handleFileUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  files: any[];
  setFiles: Dispatch<SetStateAction<FileData[]>>;
}

const CustomFileUpload = ({
  handleFileUpload,
  files,
  setFiles = () => null,
}: CustomFileUploadProps) => {
  // File input ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle file selection
  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  // Handle file removal
  const handleRemoveFile = (fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  // Handle drag and drop
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);

    if (droppedFiles.length === 0) return;

    const newFiles: FileData[] = droppedFiles.map((file, index) => {
      const id = `dropped-file-${Date.now()}-${index}`;
      return {
        id,
        file,
        name: file.name,
        size: formatFileSize(file.size),
        progress: 0,
        error: false,
        uploaded: false,
      };
    });

    setFiles((prev) => [...prev, ...newFiles]);

    // Simulate upload progress for each file
    newFiles.forEach((fileObj) => {
      simulateFileUpload(fileObj.id, setFiles);
    });
  };

  return (
    <div>
      <div>
        <div className="flex items-center gap-2 mb-4">
          <PiFolderPlus size={20} color="hsl(var(--primary))" />
          <h3 className="text-base font-medium">Upload documents</h3>
        </div>
        <div
          className={`border border-dashed rounded-[10px] p-6 mb-2 ${
            isDragging ? "border-purple-500 bg-purple-50" : ""
          }`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center justify-center text-center py-8">
            <div className="flex items-center justify-center mb-2">
              <Image src={docsupload} alt="document" />
            </div>
            <p className="text-primary-text">
              Drag-n-drop file here or{" "}
              <span
                className="underline font-medium cursor-pointer"
                onClick={handleFileSelect}
              >
                Choose file
              </span>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileUpload}
                multiple
              />
            </p>
          </div>
        </div>

        <div className="text-xs text-gray-400 mb-8">
          Supported formats: PDF, PNG, DOCX, XLSX or JPG
        </div>

        <div className="space-y-3">
          {files.map((file) => (
            <div
              key={file.id}
              className="flex items-start gap-3 border rounded-[15px] p-4 border-gray-300"
            >
              <div className="w-10 h-10 bg-primary rounded-[10px] flex items-center justify-center">
                <PiPaperclip className="w-5 h-5 text-white" />
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-sm font-medium">{file.name}</div>
                    <div className="text-xs text-gray-500">{file.size}</div>
                  </div>

                  <button
                    className={
                      file.error
                        ? "text-red-500"
                        : "text-gray-400 hover:text-gray-600"
                    }
                    onClick={() => handleRemoveFile(file.id)}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      file.error ? "bg-red-500" : "bg-green-500"
                    }`}
                    style={{ width: `${file.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomFileUpload;
