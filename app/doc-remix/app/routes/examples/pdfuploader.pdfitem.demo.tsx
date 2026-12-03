import {
  UplofileCancel,
  UplofileRemove,
  UplofileRetry,
  type UploadFileItem,
} from "@/components/ui/uplofile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  IoBanOutline,
  IoCloseOutline,
  IoRefreshOutline,
} from "react-icons/io5";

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
      className={cn(
        "flex min-w-0 items-center gap-1 rounded-lg border p-3",
        selected && "border-primary bg-primary/5",
      )}
    >
      <button
        aria-pressed={selected}
        onClick={onSelect}
        className="min-w-0 flex-1 space-y-1.5 text-left"
      >
        <p className="truncate text-sm font-medium" title={item.name}>
          {item.name}
        </p>
        {item.status === "uploading" ? (
          <Progress value={item.progress} className="h-1" />
        ) : (
          <Badge
            variant={item.status === "error" ? "destructive" : "secondary"}
          >
            {item.status}
          </Badge>
        )}
      </button>

      {/* Cancel only renders while the file is uploading. */}
      <UplofileCancel uid={item.uid} asChild>
        <Button variant="ghost" size="icon" title="Cancel upload">
          <IoBanOutline />
        </Button>
      </UplofileCancel>
      {(item.status === "error" || item.status === "canceled") && (
        <UplofileRetry uid={item.uid} asChild>
          <Button variant="ghost" size="icon" title="Retry upload">
            <IoRefreshOutline />
          </Button>
        </UplofileRetry>
      )}
      <UplofileRemove uid={item.uid} asChild>
        <Button variant="ghost" size="icon" title="Remove file">
          <IoCloseOutline />
        </Button>
      </UplofileRemove>
    </li>
  );
}
