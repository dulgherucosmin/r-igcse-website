import { ReactNode } from "react";

function CustomLink ({
  href,
  children,
  target = "_blank",
}: {
  href: string;
  children: ReactNode;
  target?: "_blank" | "_self";
}) {
  return (
    <a
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className="font-medium text-foreground underline decoration-primary decoration-1.5 underline-offset-4 hover:text-primary"
    >
      {children}
    </a>
  );
}

export { CustomLink }