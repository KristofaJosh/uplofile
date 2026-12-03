import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Set the worker in the same module that renders <Document>.
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

const MAX_WIDTH = 640;

export default function PdfViewer({ source }: { source: File | string }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number>();
  const [pages, setPages] = useState(0);
  const [page, setPage] = useState(1);

  // Fit the page to the box width so it works on narrow screens.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.min(entry.contentRect.width, MAX_WIDTH));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    // The box has a fixed 3:4 ratio (capped at 75vh), so loading a page or
    // switching files never changes its height. Taller pages scroll inside.
    <div
      data-testid="pdf-viewer"
      className="relative w-full aspect-[3/4] max-h-[75vh] overflow-hidden rounded-2xl border bg-muted/30"
    >
      <div
        ref={scrollRef}
        className="absolute inset-0 flex justify-center overflow-y-auto [scrollbar-gutter:stable] p-2 pb-16"
      >
        {width !== undefined && (
          <Document
            file={source}
            onLoadSuccess={(pdf) => setPages(pdf.numPages)}
            loading={
              <p className="p-8 text-sm text-muted-foreground">Loading PDF…</p>
            }
            error={
              <p className="p-8 text-sm text-destructive">
                Could not load this PDF.
              </p>
            }
          >
            <Page pageNumber={page} width={width} />
          </Document>
        )}
      </div>

      {/* Page controls float over the bottom of the box. */}
      {pages > 0 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full border bg-background/80 p-1 shadow-lg backdrop-blur-md">
          <button
            type="button"
            onClick={() => setPage((p) => p - 1)}
            disabled={page <= 1}
            aria-label="Previous page"
            className="p-2 rounded-full hover:bg-muted disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <IoChevronBackOutline className="h-4 w-4" />
          </button>
          <span
            className="px-2 text-xs font-medium tabular-nums"
            data-testid="pdf-page-indicator"
          >
            {page} / {pages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => p + 1)}
            disabled={page >= pages}
            aria-label="Next page"
            className="p-2 rounded-full hover:bg-muted disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <IoChevronForwardOutline className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
