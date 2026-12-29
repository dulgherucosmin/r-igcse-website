import type { ComponentProps } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Discord } from "@/components/ui/svgs/discord";
import { Reddit } from "@/components/ui/svgs/reddit";
import { YouTube } from "@/components/ui/svgs/youtube";
import { cn } from "@/lib/utils";

const BRAND_LOGOS = [
  { pattern: /(^|\.)(discord\.gg|discord\.com)$/, Logo: Discord },
  { pattern: /(^|\.)reddit\.com$/, Logo: Reddit },
  { pattern: /(^|\.)youtube\.com$/, Logo: YouTube },
];

function brandLogo(href?: string) {
  if (!href?.startsWith("http")) return null;
  const { hostname } = new URL(href);
  return BRAND_LOGOS.find(({ pattern }) => pattern.test(hostname))?.Logo;
}

export function TextLink({
  className,
  children,
  showBrandIcon = true,
  ...props
}: ComponentProps<"a"> & { showBrandIcon?: boolean }) {
  const external = props.href?.startsWith("http");
  const Logo = showBrandIcon ? brandLogo(props.href) : null;

  return (
    <a
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      {...props}
      className={cn(
        buttonVariants({ variant: "link" }),
        cn(
          "inline h-auto p-0 align-baseline text-[length:inherit] font-[inherit] whitespace-normal text-blue-700 underline dark:text-blue-300 underline-offset-4",
          className,
        ),
      )}
    >
      {Logo && (
        <Logo
          aria-hidden="true"
          className="mr-[0.3em] inline-block size-[1em] align-[-0.125em]"
        />
      )}
      {children}
    </a>
  );
}
