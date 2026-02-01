import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  containerClassName?: string;
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, containerClassName, children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("py-16 md:py-24", className)}
        {...props}
      >
        <div className={cn("container mx-auto px-6 md:px-12", containerClassName)}>
          {children}
        </div>
      </section>
    );
  }
);
Section.displayName = "Section";

interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  tagline?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

const SectionHeader = React.forwardRef<HTMLDivElement, SectionHeaderProps>(
  ({ className, tagline, title, subtitle, align = "center", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "mb-12 md:mb-16",
          align === "center" && "text-center",
          className
        )}
        {...props}
      >
        {tagline && (
          <span className="text-primary text-sm uppercase tracking-[0.3em] mb-4 block">
            {tagline}
          </span>
        )}
        <h2 className="text-foreground">{title}</h2>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    );
  }
);
SectionHeader.displayName = "SectionHeader";

export { Section, SectionHeader };
