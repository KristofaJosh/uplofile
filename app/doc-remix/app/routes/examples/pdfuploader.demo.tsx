import { lazy, Suspense, useState } from "react";
import {
  UplofileRoot,
  UplofileTrigger,
  UplofileDropzone,
  UplofilePreview,
  type UploadFileItem,
} from "@/components/ui/uplofile";
import { IoCloudUploadOutline } from "react-icons/io5";
import { ClientOnly } from "@/components/ClientOnly";
import { mockUpload } from "@/lib/utils.ts";
import { PdfItem } from "./pdfuploader.pdfitem.demo.tsx";

// pdf.js must not load during SSR, so the viewer is lazy and client-only.
const PdfViewer = lazy(() => import("./pdfuploader.viewer.demo.tsx"));

function PdfWorkspace({ items }: { items: UploadFileItem[] }) {
  const [selectedUid, setSelectedUid] = useState<string>();
  // Falls back to the first file when the selection is removed.
  const selected = items.find((i) => i.uid === selectedUid) ?? items[0];
  // Prefer the local File so the viewer doesn't reload when the upload ends.
  const source = selected?.file ?? selected?.url;

  if (items.length === 0) return null;

  return (
    <div className="grid gap-4">
      <ul className="grid gap-2">
        {items.map((item) => (
          <PdfItem
            key={item.uid}
            item={item}
            selected={item.uid === selected?.uid}
            onSelect={() => setSelectedUid(item.uid)}
          />
        ))}
      </ul>

      <ClientOnly>
        <Suspense
          fallback={
            <p className="text-sm text-muted-foreground">Loading viewer…</p>
          }
        >
          {selected && source && (
            <PdfViewer key={selected.uid} source={source} />
          )}
        </Suspense>
      </ClientOnly>
    </div>
  );
}

export default function PdfUploaderDemo() {
  return (
    <div className="w-full max-w-2xl mx-auto">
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

          <UplofilePreview
            render={({ items }) => <PdfWorkspace items={items} />}
          />
        </div>
      </UplofileRoot>
    </div>
  );
}
