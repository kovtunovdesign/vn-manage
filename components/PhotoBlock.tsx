type PhotoBlockProps = {
  caption: string;
  className?: string;
  rounded?: boolean;
  tone?: "photo" | "alt";
};

export function PhotoBlock({
  caption,
  className = "",
  rounded = true,
  tone = "photo",
}: PhotoBlockProps) {
  return (
    <div
      className={`relative min-h-[320px] overflow-hidden md:min-h-[420px] lg:min-h-[520px] ${tone === "photo" ? "bg-photo" : "bg-photo-alt"} ${rounded ? "rounded-[12px]" : ""} ${className}`}
    >
      <p className="absolute left-6 top-6 text-[13px] font-semibold tracking-[0.08em] text-muted">
        PHOTO
      </p>
      <p className="absolute bottom-6 left-6 right-6 whitespace-pre-line text-[15px] font-medium leading-snug text-ink md:text-[16px]">
        {caption}
      </p>
    </div>
  );
}
