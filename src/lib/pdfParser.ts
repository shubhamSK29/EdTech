export async function extractTextFromPdf(file: File): Promise<string> {
  // Simple, dependency-free fallback that attempts to read the raw text
  // content from the uploaded file. For real PDF parsing you would re‑enable
  // pdfjs, but this guarantees the UI can render everywhere.
  try {
    return await file.text();
  } catch {
    return '';
  }
}

