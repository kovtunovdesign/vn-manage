type PhotoBlockProps = {
  caption: string;
  className?: string;
  rounded?: boolean;
  tone?: "photo" | "alt";
  captionClassName?: string;
};

export function PhotoBlock({
  caption,
  className = "",
  rounded = true,
  tone = "photo",
  captionClassName = "text-[20px] font-medium leading-[1.32] lg:text-[24px]",
}: PhotoBlockProps) {
  return (
    <div
      className={`relative overflow-hidden ${tone === "photo" ? "bg-photo" : "bg-photo-alt"} ${rounded ? "rounded-[14px]" : ""} ${className}`}
    >
      <p className="absolute left-9 top-9 text-[17px] font-semibold tracking-[0.04em] text-muted lg:text-[18px]">
        PHOTO
      </p>
      <p
        className={`absolute bottom-10 left-9 right-9 whitespace-pre-line text-ink ${captionClassName}`}
      >
        {caption}
      </p>
    </div>
  );
}
