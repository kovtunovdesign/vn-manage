type SectionProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export function Section({ children, className = "", id }: SectionProps) {
  return (
    <section
      id={id}
      className={`bg-canvas px-[24px] py-[72px] sm:px-[40px] lg:min-h-[1080px] lg:px-[120px] lg:py-[120px] ${className}`}
    >
      {children}
    </section>
  );
}
