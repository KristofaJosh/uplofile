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
  IoRefreshOutline,
} from "react-icons/io5";

const action = "shrink-0 rounded-lg p-2 text-muted-foreground hover:bg-muted";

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
        "flex min-w-0 items-center gap-2 rounded-xl border p-3",
        selected && "border-primary bg-primary/5",
      )}
    >
      <button
        aria-pressed={selected}
        onClick={onSelect}
        className="min-w-0 flex-1 space-y-1 text-left"
      >
        <p className="truncate text-sm font-semibold" title={item.name}>
          {item.name}
        </p>
        {item.status === "uploading" ? (
          <div className="h-1 rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${item.progress ?? 0}%` }}
            />
          </div>
        ) : (
          <p
            data-state={item.status}
            className="text-xs uppercase text-muted-foreground data-[state=done]:text-emerald-600 data-[state=error]:text-destructive"
          >
            {item.status}
          </p>
        )}
      </button>

      {/* Cancel only renders while the file is uploading. */}
      <UplofileCancel uid={item.uid} title="Cancel upload" className={action}>
        <IoBanOutline />
      </UplofileCancel>
      {item.status === "error" && (
        <UplofileRetry uid={item.uid} title="Retry upload" className={action}>
          <IoRefreshOutline />
        </UplofileRetry>
      )}
      <UplofileRemove uid={item.uid} title="Remove file" className={action}>
        <IoCloseOutline />
      </UplofileRemove>
    </li>
  );
}
