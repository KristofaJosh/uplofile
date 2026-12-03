import { clsx } from "clsx";
import {
  UplofileCancel,
  UplofileRemove,
  UplofileRetry,
  type UploadFileItem,
} from "@/components/ui/uplofile";
import {
  IoBanOutline,
  IoCloseOutline,
  IoDocumentTextOutline,
  IoRefreshOutline,
} from "react-icons/io5";
import { formatBytes } from "@/lib/utils.ts";

export function PdfItem({
  item,
  selected,
  onSelect,
}: {
  item: UploadFileItem;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <li
      className={clsx(
        "flex min-w-0 items-center gap-3 p-3 rounded-xl border transition-colors",
        selected ? "border-primary bg-primary/5" : "hover:bg-muted/50",
      )}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        className="flex flex-1 min-w-0 items-center gap-3 text-left"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <IoDocumentTextOutline className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold truncate" title={item.name}>
            {item.name}
          </p>
          {item.status === "uploading" ? (
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 h-1 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${item.progress ?? 0}%` }}
                />
              </div>
              <span className="text-[10px] font-medium tabular-nums">
                {item.progress ?? 0}%
              </span>
            </div>
          ) : (
            <p
              className={clsx(
                "text-[10px] font-bold uppercase tracking-wider",
                item.status === "done" && "text-emerald-600",
                item.status === "error" && "text-destructive",
                item.status !== "done" &&
                  item.status !== "error" &&
                  "text-muted-foreground",
              )}
            >
              {item.status}
              {item.file && ` · ${formatBytes(item.file.size)}`}
            </p>
          )}
        </div>
      </button>

      {item.status === "uploading" && (
        <UplofileCancel
          uid={item.uid}
          title="Cancel upload"
          className="shrink-0 p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
        >
          <IoBanOutline className="h-4 w-4" />
        </UplofileCancel>
      )}
      {item.status === "error" && (
        <UplofileRetry
          uid={item.uid}
          title="Retry upload"
          className="shrink-0 p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
        >
          <IoRefreshOutline className="h-4 w-4" />
        </UplofileRetry>
      )}
      <UplofileRemove
        uid={item.uid}
        title="Remove file"
        className="shrink-0 p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
      >
        <IoCloseOutline className="h-4 w-4" />
      </UplofileRemove>
    </li>
  );
}
