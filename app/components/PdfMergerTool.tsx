'use client';
import { useState, useRef } from 'react';
import { PDFDocument } from 'pdf-lib';

export default function PdfMergerTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [merging, setMerging] = useState(false);
  const [progress, setProgress] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
      setDownloadUrl('');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      setFiles(prev => [...prev, ...Array.from(e.dataTransfer.files)]);
      setDownloadUrl('');
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const mergePDFs = async () => {
    if (files.length < 2) {
      setProgress('Please add at least 2 PDF files');
      return;
    }

    setMerging(true);
    setProgress('Merging PDFs...');

    try {
      const mergedPdf = await PDFDocument.create();

      for (let i = 0; i < files.length; i++) {
        setProgress(`Processing file ${i + 1} of ${files.length}...`);
        const fileBytes = await files[i].arrayBuffer();
        const pdf = await PDFDocument.load(fileBytes);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfBytes = await mergedPdf.save();
      const blob = new Blob([new Uint8Array(mergedPdfBytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      
      setDownloadUrl(url);
      setProgress('Merge complete! Click download to save.');
      setMerging(false);
    } catch (error) {
      setProgress('Error merging PDFs. Please ensure all files are valid PDFs.');
      setMerging(false);
    }
  };

  const downloadPDF = () => {
    if (downloadUrl) {
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = 'merged.pdf';
      a.click();
    }
  };

  return (
    <section className="glass-panel p-6 sm:p-10">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>Browser based
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">PDF Merger</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-300">Combine multiple PDF files into one document. Fast, secure, and completely private—all processing happens in your browser.</p>
        </div>
        <div onDrop={handleDrop} onDragOver={(e) => e.preventDefault()} className="group flex cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-slate-600 bg-slate-900/40 px-6 py-12 text-center transition hover:border-cyan-400/60 hover:bg-slate-900/60" onClick={() => fileInputRef.current?.click()}>
          <svg className="h-12 w-12 text-slate-400 transition group-hover:text-cyan-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"/></svg>
          <div>
            <p className="text-lg font-semibold text-white">Drop PDF files here or click to browse</p>
            <p className="mt-1 text-sm text-slate-400">Add multiple PDF files to merge</p>
          </div>
          <input ref={fileInputRef} type="file" accept="application/pdf" multiple onChange={handleFileChange} className="hidden"/>
        </div>
        {files.length > 0 && (
          <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
            <p className="mb-4 text-sm font-medium text-slate-300">{files.length} file(s) added</p>
            <div className="space-y-2">
              {files.map((file, index) => (
                <div key={index} className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-900/40 px-4 py-3">
                  <span className="text-sm text-white">{file.name}</span>
                  <button onClick={() => removeFile(index)} className="text-red-400 hover:text-red-300">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                  </button>
                </div>
              ))}
            </div>
            <button onClick={mergePDFs} disabled={merging || files.length < 2} className="mt-4 w-full rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-8 py-3 font-semibold uppercase tracking-wide text-white transition hover:opacity-90 disabled:opacity-50">
              {merging ? 'Merging...' : 'Merge PDFs'}
            </button>
          </div>
        )}
        {progress && (
          <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
            <p className="text-center text-sm text-slate-300">{progress}</p>
          </div>
        )}
        {downloadUrl && (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/40 p-6">
            <svg className="h-12 w-12 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <p className="text-lg font-semibold text-white">Merge Complete!</p>
            <button onClick={downloadPDF} className="rounded-full border border-white/15 px-6 py-2 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-cyan-400/70 hover:bg-cyan-400/10">Download Merged PDF</button>
          </div>
        )}
      </div>
    </section>
  );
}
