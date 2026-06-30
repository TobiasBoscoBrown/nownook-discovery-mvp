import { Bookmark } from "lucide-react";
import { useApp } from "../lib/store";

export function SaveButton({
  id,
  size = "md",
}: {
  id: string;
  size?: "sm" | "md";
}) {
  const { saved, toggleSave } = useApp();
  const isSaved = saved.has(id);
  const dim = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSave(id);
      }}
      aria-pressed={isSaved}
      aria-label={isSaved ? "Remove from saved" : "Save this listing"}
      className={`${dim} grid place-items-center rounded-full border backdrop-blur transition-all active:scale-90 ${
        isSaved
          ? "border-clay-500 bg-clay-500 text-white shadow-sm"
          : "border-white/60 bg-white/80 text-ink hover:bg-white"
      }`}
    >
      <Bookmark
        className={size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]"}
        fill={isSaved ? "currentColor" : "none"}
        strokeWidth={2}
      />
    </button>
  );
}
