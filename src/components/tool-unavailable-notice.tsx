import { Link } from "@tanstack/react-router";
import { Info } from "lucide-react";

export function ToolUnavailableNotice() {
  return (
    <div
      role="status"
      className="mb-4 flex gap-3 rounded-2xl border border-border bg-secondary/50 p-4 text-sm"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      <p className="text-muted-foreground">
        <span className="font-semibold text-foreground">Temporarily unavailable.</span> This tool depends on an
        external data source that is not connected right now, so it can't run at the moment. Browse our{" "}
        <Link to="/tools" className="underline underline-offset-2 hover:text-foreground">
          other free tools
        </Link>{" "}
        in the meantime.
      </p>
    </div>
  );
}
