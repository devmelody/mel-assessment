import Link, { LinkProps } from "next/link";
import { AnchorHTMLAttributes, forwardRef } from "react";

type IAppLinkProps = LinkProps<string> &
  AnchorHTMLAttributes<HTMLAnchorElement>;

const AppLink = forwardRef<HTMLAnchorElement, IAppLinkProps>(
  ({ href, children, className, ...props }, ref) => {
    return (
      <Link
        href={href}
        ref={ref}
        className={`text-primary hover:underline hover:text-primary/90 ${
          className ?? ""
        }`}
        {...props}
      >
        {children}
      </Link>
    );
  },
);

AppLink.displayName = "AppLink";

export default AppLink;
