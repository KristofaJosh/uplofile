import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { Button } from "@/components/ui/button";

// Set the worker in the same module that renders <Document>.
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export default function PdfViewer({ file }: { file?: File | string }) {
  const [pages, setPages] = useState(0);
  const [page, setPage] = useState(1);

  return (
    <div data-testid="pdf-viewer" className="relative h-full p-2">
      <Document
        file={file}
        onLoadSuccess={(pdf) => setPages(pdf.numPages)}
        className="h-full"
      >
        {/* Render once, then let CSS fit the canvas inside the box. */}
        <Page
          pageNumber={page}
          width={640}
          renderTextLayer={false}
          renderAnnotationLayer={false}
          className="h-full !bg-transparent [&_canvas]:!size-full [&_canvas]:object-contain"
        />
      </Document>

      {pages > 0 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center rounded-full border bg-background/80 text-xs shadow-lg backdrop-blur">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Previous page"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="rounded-full"
          >
            <IoChevronBack />
          </Button>
          <span data-testid="pdf-page-indicator" className="tabular-nums">
            {page} / {pages}
          </span>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Next page"
            disabled={page >= pages}
            onClick={() => setPage(page + 1)}
            className="rounded-full"
          >
            <IoChevronForward />
          </Button>
        </div>
      )}
    </div>
  );
}
