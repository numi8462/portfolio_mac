import { Document, Page, pdfjs } from 'react-pdf';

import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

interface ResumeViewerProps {
  file: string;
  pageNumber: number;
  onLoad: (numPages: number) => void;
}

const ResumeViewer = ({ file, pageNumber, onLoad }: ResumeViewerProps) => (
  <Document
    file={file}
    externalLinkTarget="_blank"
    onLoadSuccess={({ numPages }) => onLoad(numPages)}
  >
    <Page pageNumber={pageNumber} renderTextLayer renderAnnotationLayer />
  </Document>
);

export default ResumeViewer;
