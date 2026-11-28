import { Link } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  children: ReactNode;
}

const projectPath = /^\/projects\/([^/]+)$/;
const blogPath = /^\/blog\/([^/]+)$/;
const galleryPath = /^\/gallery\/([^/]+)$/;

export function AppLink({ href, children, onClick, ...props }: AppLinkProps) {
  if (!href.startsWith("/")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (props.target === "_blank") return;

    requestAnimationFrame(() => document.getElementById("iso-main")?.focus());
  };

  const internalProps = { ...props, onClick: handleClick };
  const path = href.replace(/\/+$/, "") || "/";

  if (path === "/") {
    return (
      <Link to="/" viewTransition {...internalProps}>
        {children}
      </Link>
    );
  }
  if (path === "/blog") {
    return (
      <Link to="/blog/" viewTransition {...internalProps}>
        {children}
      </Link>
    );
  }
  if (path === "/projects") {
    return (
      <Link to="/projects/" viewTransition {...internalProps}>
        {children}
      </Link>
    );
  }
  if (path === "/gallery") {
    return (
      <Link to="/gallery/" viewTransition {...internalProps}>
        {children}
      </Link>
    );
  }
  if (path === "/music") {
    return (
      <Link to="/music/" viewTransition {...internalProps}>
        {children}
      </Link>
    );
  }

  const project = projectPath.exec(path);
  if (project) {
    return (
      <Link to="/projects/$slug/" params={{ slug: project[1] }} viewTransition {...internalProps}>
        {children}
      </Link>
    );
  }

  const blog = blogPath.exec(path);
  if (blog) {
    return (
      <Link to="/blog/$slug/" params={{ slug: blog[1] }} viewTransition {...internalProps}>
        {children}
      </Link>
    );
  }

  const gallery = galleryPath.exec(path);
  if (gallery) {
    return (
      <Link to="/gallery/$slug/" params={{ slug: gallery[1] }} viewTransition {...internalProps}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
