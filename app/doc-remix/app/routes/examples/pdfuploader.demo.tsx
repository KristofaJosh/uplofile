import { lazy, Suspense, useState } from "react";
import {
  UplofileRoot,
  UplofileTrigger,
  UplofileDropzone,
  UplofilePreview,
} from "@/components/ui/uplofile";
import { ClientOnly } from "@/components/ClientOnly";
import { mockUpload } from "@/lib/utils.ts";
import { PdfItem } from "./pdfuploader.pdfitem.demo.tsx";

// pdf.js can't run during SSR, so the viewer loads on the client only.
const PdfViewer = lazy(() => import("./pdfuploader.viewer.demo.tsx"));

export default function PdfUploaderDemo() {
  const [selectedUid, setSelectedUid] = useState<string>();

  return (
    <UplofileRoot upload={mockUpload} accept="application/pdf" multiple>
      <UplofileDropzone asChild>
        <UplofileTrigger asChild>
          <div className="grid h-32 cursor-pointer place-items-center rounded-3xl border-2 border-dashed text-sm font-semibold hover:border-primary/50 data-[dragging=true]:border-primary data-[dragging=true]:bg-primary/10">
            Click or drag PDFs to upload
          </div>
        </UplofileTrigger>
      </UplofileDropzone>

      <UplofilePreview
        render={({ items }) => {
          // Falls back to the first file when the selection is removed.
          const selected = items.find((i) => i.uid === selectedUid) ?? items[0];
          if (!selected) return null;

          return (
            <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-start">
              <ul className="grid grid-cols-[minmax(0,1fr)] gap-2">
                {items.map((item) => (
                  <PdfItem
                    key={item.uid}
                    item={item}
                    selected={item.uid === selected.uid}
                    onSelect={() => setSelectedUid(item.uid)}
                  />
                ))}
              </ul>

              {/* Fixed box, so changing page or file never shifts the layout. */}
              <div className="aspect-[3/4] max-h-[75vh] rounded-2xl border bg-muted/30">
                <ClientOnly>
                  <Suspense>
                    {/* Prefer the local File: it's there while uploading and
                        doesn't reload the viewer when the upload finishes. */}
                    <PdfViewer
                      key={selected.uid}
                      file={selected.file ?? selected.url}
                    />
                  </Suspense>
                </ClientOnly>
              </div>
            </div>
          );
        }}
      />
    </UplofileRoot>
  );
}
