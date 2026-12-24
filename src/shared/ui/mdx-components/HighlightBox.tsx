import React from "react";

interface HighlightBoxProps {
  type?: "info" | "warning" | "success" | "error";
  title?: string;
  children: React.ReactNode;
}

const styles = {
  info: "border-primary/30 bg-primary/5 dark:border-primary/50 dark:bg-primary/10",
  warning: "border-warning/30 bg-warning/5 dark:border-warning/50 dark:bg-warning/10",
  success:
    "border-secondary/30 bg-secondary/5 dark:border-secondary/50 dark:bg-secondary/10",
  error: "border-error/30 bg-error/5 dark:border-error/50 dark:bg-error/10",
};

const iconColors = {
  info: "text-primary",
  warning: "text-warning-text",
  success: "text-secondary-text",
  error: "text-error-text",
} as const;

export function HighlightBox({
  type = "info",
  title,
  children,
}: HighlightBoxProps) {
  return (
    <aside
      className={`my-6 rounded-lg border-l-4 p-5 ${styles[type]}`}
      role="note"
    >
      {title && (
        <p className={`mb-2 text-sm font-semibold ${iconColors[type]}`}>
          {title}
        </p>
      )}
      <div className="text-subtle text-sm leading-relaxed [&>ul]:mt-2 [&>ul]:list-disc [&>ul]:space-y-1 [&>ul]:pl-5">
        {children}
      </div>
    </aside>
  );
}
