import { lazy, Suspense, useState } from "react";
import {
  UplofileRoot,
  UplofileTrigger,
  UplofileDropzone,
  UplofilePreview,
  type UploadFileItem,
} from "@/components/ui/uplofile";
import { IoCloudUploadOutline, IoDocumentTextOutline } from "react-icons/io5";
import { ClientOnly } from "@/components/ClientOnly";
import { mockUpload } from "@/lib/utils.ts";
import { PdfItem } from "./pdfuploader.pdfitem.demo.tsx";

// pdf.js must not load during SSR, so the viewer is lazy and client-only.
const PdfViewer = lazy(() => import("./pdfuploader.viewer.demo.tsx"));

// Falls back to the first file when the selection is removed.
function getSelected(items: UploadFileItem[], selectedUid?: string) {
  return items.find((i) => i.uid === selectedUid) ?? items[0];
}

function ViewerPlaceholder({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 w-full aspect-[3/4] max-h-[75vh] rounded-2xl border border-dashed bg-muted/20 p-6 text-center text-sm text-muted-foreground">
      {children}
    </div>
  );
}

// Same box as the viewer, so nothing shifts while it loads.
const loadingViewer = <ViewerPlaceholder>Loading viewer…</ViewerPlaceholder>;

export default function PdfUploaderDemo() {
  const [selectedUid, setSelectedUid] = useState<string>();

  return (
    <div className="w-full max-w-4xl mx-auto">
      <UplofileRoot upload={mockUpload} accept="application/pdf" multiple>
        <div className="space-y-6">
          <UplofileDropzone asChild>
            <UplofileTrigger asChild>
              <div className="flex flex-col items-center justify-center gap-3 w-full h-40 p-6 text-center border-2 border-dashed border-muted-foreground/25 rounded-3xl bg-muted/5 hover:bg-muted/10 hover:border-primary/50 transition-all cursor-pointer data-[dragging=true]:border-primary data-[dragging=true]:bg-primary/10">
                <div className="p-3 rounded-2xl bg-background border shadow-sm text-primary">
                  <IoCloudUploadOutline className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold tracking-tight">
                    Click or drag PDFs to upload
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PDF files only
                  </p>
                </div>
              </div>
            </UplofileTrigger>
          </UplofileDropzone>

          <div className="grid gap-6 md:grid-cols-2 md:items-start">
            <UplofilePreview
              render={({ items }) => {
                const selected = getSelected(items, selectedUid);
                return (
                  <ul className="grid grid-cols-[minmax(0,1fr)] gap-2">
                    {items.map((item) => (
                      <PdfItem
                        key={item.uid}
                        item={item}
                        selected={item.uid === selected?.uid}
                        onSelect={() => setSelectedUid(item.uid)}
                      />
                    ))}
                  </ul>
                );
              }}
            />
            <div className="min-w-0 md:sticky md:top-20">
              <UplofilePreview
                render={({ items }) => {
                  const selected = getSelected(items, selectedUid);
                  // Prefer the local File so the viewer doesn't reload when the upload ends.
                  const source = selected?.file ?? selected?.url;

                  if (!selected || !source) {
                    return (
                      <ViewerPlaceholder>
                        <IoDocumentTextOutline className="h-8 w-8 opacity-40" />
                        Upload a PDF to preview it here
                      </ViewerPlaceholder>
                    );
                  }

                  return (
                    <ClientOnly fallback={loadingViewer}>
                      <Suspense fallback={loadingViewer}>
                        <PdfViewer key={selected.uid} source={source} />
                      </Suspense>
                    </ClientOnly>
                  );
                }}
              />
            </div>
          </div>
        </div>
      </UplofileRoot>
    </div>
  );
}
