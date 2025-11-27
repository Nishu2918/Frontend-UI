import { NavLink as RouterNavLink, NavLinkProps, useLocation } from "react-router-dom";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface NavLinkCompatProps extends NavLinkProps {
  activeClassName?: string;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  ({ className, activeClassName, to, ...props }, ref) => {
    const location = useLocation();

    // ⭐ SUPER IMPORTANT — MATCH FULL PATH EXACTLY LIKE n8n
    const isActive = location.pathname === to;

    return (
      <RouterNavLink
        ref={ref}
        to={to}
        className={() =>
          cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
            isActive ? activeClassName : "hover:bg-sidebar-accent"
          )
        }
        {...props}
      />
    );
  }
);

NavLink.displayName = "NavLink";

export { NavLink };
