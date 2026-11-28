import { Link, type LinkProps } from "@tanstack/react-router";
import { clsx } from "clsx";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type IsoButtonBaseProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  variant?: "solid" | "ghost" | "accent";
  children: ReactNode;
};

type IsoButtonLinkProps = IsoButtonBaseProps & {
  to: LinkProps["to"];
  params?: Record<string, string>;
  href?: never;
  external?: never;
};

type IsoButtonAnchorProps = IsoButtonBaseProps & {
  href: string;
  external?: boolean;
  to?: never;
  params?: never;
};

type IsoButtonProps = IsoButtonLinkProps | IsoButtonAnchorProps;

export function IsoButton({ variant = "solid", className, children, ...props }: IsoButtonProps) {
  const classes = clsx("iso-btn", `iso-btn--${variant}`, className);

  if (props.href !== undefined) {
    const { href, external = false, ...anchorProps } = props;
    return (
      <a
        className={classes}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...anchorProps}
      >
        <span className="iso-btn-depth" aria-hidden="true" />
        <span className="iso-btn-face">{children}</span>
      </a>
    );
  }

  const linkProps = { ...props, className: classes, viewTransition: true } as unknown as LinkProps;
  return (
    <Link {...linkProps}>
      <span className="iso-btn-depth" aria-hidden="true" />
      <span className="iso-btn-face">{children}</span>
    </Link>
  );
}
