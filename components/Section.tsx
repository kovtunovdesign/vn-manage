type SectionProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  hero?: boolean;
};

export function Section({
  children,
  className = "",
  id,
  hero = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`bg-canvas ${hero ? "flex min-h-[calc(100dvh-4.5rem)] items-center" : ""} ${className}`}
    >
      <div
        className={`page-wrap w-full ${hero ? "py-16 md:py-20" : "py-16 md:py-20 lg:py-24"}`}
      >
        {children}
      </div>
    </section>
  );
}
