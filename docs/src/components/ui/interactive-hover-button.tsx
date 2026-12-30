import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { IconArrowNarrowRightDashed } from "@tabler/icons-react";

import { cn } from "@/lib/utils";

const BASE_CLASSES =
  "group bg-background relative inline-block w-auto cursor-pointer overflow-hidden rounded-full border p-2 px-6 text-center text-xs font-semibold sm:text-sm disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-fd-foreground";

type CommonHoverButtonProps = {
  variant?: "default" | "destructive";
  icon?: ReactNode;
};

type InteractiveHoverButtonLinkProps = CommonHoverButtonProps &
  Omit<ComponentProps<typeof Link>, "href"> & {
    href: ComponentProps<typeof Link>["href"];
  };

type InteractiveHoverButtonNativeProps = CommonHoverButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export type InteractiveHoverButtonProps =
  InteractiveHoverButtonLinkProps | InteractiveHoverButtonNativeProps;

function HoverButtonContent({
  children,
  variant = "default",
  icon,
}: {
  children: ReactNode;
  variant?: "default" | "destructive";
  icon?: ReactNode;
}) {
  const isDestructive = variant === "destructive";

  return (
    <>
      <span className="flex items-center justify-center gap-2">
        <span
          aria-hidden="true"
          className={cn(
            "h-2 w-2 rounded-full transition-all duration-300 group-hover:scale-[100.8] group-focus-visible:scale-[100.8]",
            isDestructive ? "bg-destructive" : "bg-primary",
          )}
        />
        <span className="inline-block transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0 group-focus-visible:translate-x-12 group-focus-visible:opacity-0">
          {children}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover:-translate-x-5 group-hover:opacity-100 group-focus-visible:-translate-x-5 group-focus-visible:opacity-100",
          isDestructive ? "text-background" : "text-primary-foreground",
        )}
      >
        <span>{children}</span>
        {icon ?? <IconArrowNarrowRightDashed />}
      </span>
    </>
  );
}

export function InteractiveHoverButton(props: InteractiveHoverButtonProps) {
  if (props.href !== undefined) {
    const {
      children,
      className,
      href,
      variant = "default",
      icon,
      ...linkProps
    } = props;
    return (
      <Link href={href} className={cn(BASE_CLASSES, className)} {...linkProps}>
        <HoverButtonContent variant={variant} icon={icon}>
          {children}
        </HoverButtonContent>
      </Link>
    );
  }

  const { children, className, variant = "default", icon, ...rest } = props;
  delete rest.href;
  const buttonProps: ButtonHTMLAttributes<HTMLButtonElement> = rest;

  return (
    <button
      type="button"
      className={cn(BASE_CLASSES, className)}
      {...buttonProps}
    >
      <HoverButtonContent variant={variant} icon={icon}>
        {children}
      </HoverButtonContent>
    </button>
  );
}
