import React, { useCallback, useState } from 'react';
import { extractTextFromPdf } from '../lib/pdfParser';

interface ResumeUploadProps {
  onResumeParsed: (text: string) => void;
}

export const ResumeUpload: React.FC<ResumeUploadProps> = ({ onResumeParsed }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;
      const file = files[0];

      if (file.type !== 'application/pdf') {
        setError('Please upload a PDF resume.');
        return;
      }

      setError(null);
      setLoading(true);
      setFileName(file.name);

      try {
        const text = await extractTextFromPdf(file);
        onResumeParsed(text);
      } catch (e) {
        console.error(e);
        setError('Failed to read PDF. Please try another file.');
      } finally {
        setLoading(false);
      }
    },
    [onResumeParsed]
  );

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  };

  return (
    <div className="card relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-brand-500/10 via-transparent to-purple-500/10" />
      <div className="relative flex flex-col gap-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-[0.2em]">
            Resume
          </h2>
          <p className="mt-1 text-lg font-semibold text-slate-50">
            Upload your PDF to generate a tailored upskilling roadmap.
          </p>
        </div>

        <div
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          className={`mt-2 flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-6 py-8 transition 
          ${
            isDragging
              ? 'border-brand-500/80 bg-slate-900/80'
              : 'border-slate-700/80 bg-slate-900/40'
          }`}
        >
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-500/15 text-brand-200 ring-1 ring-brand-500/40">
              ⬆
            </span>
            <div className="text-left">
              <p className="font-medium">
                {isDragging ? 'Drop your PDF here' : 'Drag & drop your resume'}
              </p>
              <p className="text-xs text-slate-400">
                or click to browse a file from your computer
              </p>
            </div>
          </div>
          <label className="mt-2 inline-flex cursor-pointer items-center rounded-full bg-brand-500/90 px-4 py-1.5 text-xs font-semibold text-slate-950 shadow-lg shadow-brand-500/40 hover:bg-brand-400 transition">
            <span>Select PDF</span>
            <input
              type="file"
              accept="application/pdf"
              onChange={onInputChange}
              className="hidden"
            />
          </label>

          {fileName && (
            <p className="mt-1 text-xs text-slate-400">
              Loaded: <span className="font-medium text-slate-200">{fileName}</span>
              {loading && <span className="ml-1 animate-pulse text-brand-300"> (processing…)</span>}
            </p>
          )}
        </div>

        {error && <p className="mt-1 text-xs text-rose-400">{error}</p>}

        <p className="mt-2 text-[11px] text-slate-500">
          We only parse the text locally in your browser. Your resume is{' '}
          <span className="font-semibold text-slate-300">never uploaded</span> to a server.
        </p>
      </div>
    </div>
  );
};

