import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({
  title,
  body,
  onCreate,
}: {
  title: string;
  body: string;
  onCreate?: () => void;
}) {
  return (
    <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-card/60 p-8 text-center">
      <div className="mb-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
        <FileText className="size-6 text-primary" />
      </div>
      <h3 className="font-medium">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{body}</p>
      {onCreate ? (
        <Button className="mt-5" variant="primary" onClick={onCreate}>
          Create prompt
        </Button>
      ) : null}
    </div>
  );
}
