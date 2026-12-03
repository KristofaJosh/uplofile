import type { MetaFunction } from "react-router";
import { withPageMeta } from "@/lib/seo";
import { ExamplePage } from "@/components/ExamplePage";
import Demo from "./pdfuploader.demo.tsx";
import demoCode from "./pdfuploader.demo.tsx?raw";
import pdfItemCode from "./pdfuploader.pdfitem.demo.tsx?raw";
import viewerCode from "./pdfuploader.viewer.demo.tsx?raw";

export const meta: MetaFunction = () => {
  return withPageMeta("/examples/pdf", [
    { title: "PDF Upload and Preview Example - Uplofile" },
    {
      name: "description",
      content:
        "Upload PDF files and preview them in the browser with react-pdf while they upload.",
    },
  ]);
};

const ExamplePdfUploader = () => {
  return (
    <ExamplePage
      title="PDF Uploader"
      description="Upload PDFs and preview them in the browser with react-pdf. Pick a file from the list to view it, with page navigation."
      codeTabs={[
        { label: "PDF uploader demo", code: demoCode },
        { label: "PDF item", code: pdfItemCode },
        { label: "PDF viewer", code: viewerCode },
      ]}
      keyPoints={[
        <>
          <code className="code-inline">accept="application/pdf"</code> limits
          both the file picker and drops
        </>,
        <>
          The preview is available while the file is still uploading, because
          it reads the local <code className="code-inline">File</code>
        </>,
        <>
          pdf.js reads the PDF into memory to render it; the upload itself
          doesn&apos;t need to
        </>,
        <>
          Items loaded from a server have no{" "}
          <code className="code-inline">file</code>, so the remote URL needs
          CORS access if it is on another origin
        </>,
        <>
          The viewer is lazy-loaded inside{" "}
          <code className="code-inline">ClientOnly</code> so pdf.js never runs
          during SSR
        </>,
      ]}
    >
      <Demo />
    </ExamplePage>
  );
};

export default ExamplePdfUploader;
