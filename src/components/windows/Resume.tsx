import WindowControls from '@components/common/WindowControls';
import WindowWrapper from '@components/common/WindowWrapper';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';

const ResumeViewer = lazy(() => import('./ResumeViewer'));
const RESUME_FILE = '/files/resume.pdf';

const Resume = () => {
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <>
      <div id="window-header">
        <WindowControls target="resume" />
        <h2>이력서.pdf</h2>

        <a href={RESUME_FILE} download className="cursor-pointer" title="이력서 다운로드">
          <Download className="icon" />
        </a>
      </div>

      <div className="overflow-y-auto" style={{ maxHeight: 'calc(100vh - 240px)' }}>
        <Suspense fallback={<p className="p-10 text-sm text-gray-500">Loading PDF...</p>}>
          <ResumeViewer file={RESUME_FILE} pageNumber={currentPage} onLoad={setNumPages} />
        </Suspense>
      </div>

      {numPages > 0 && (
        <div className="relative z-10 flex items-center justify-center gap-3 py-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="icon" />
          </button>
          <span className="text-sm">
            {currentPage} / {numPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, numPages))}
            disabled={currentPage === numPages}
            className="px-3 py-1 rounded disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="icon" />
          </button>
        </div>
      )}
    </>
  );
};

const ResumeWindow = WindowWrapper(Resume, 'resume', { initialPosition: { left: 10, top: 40 } });

export default ResumeWindow;
