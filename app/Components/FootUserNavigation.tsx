"use client";

import { usePathname } from "next/navigation";
import { appNavigation } from "../constants/navigations";
import Link from "next/link";
import { cn } from "../lib/helpers";
import { useAuthStore } from "../store/authStore";

const FootUserNavigation = () => {
  const pathname = usePathname();

  const { userData, isLoggedIn } = useAuthStore();

  if (!isLoggedIn || userData?.is_host) {
    return null;
  }

  return (
    <nav className="bg-white p-2 flex gap-1">
      {appNavigation.map(({ icon, label, locate, path }, idx) => {
        const isActive =
          label === "Explore"
            ? pathname === path || pathname.startsWith("/property")
            : pathname.startsWith(path);
        if (locate === "customer") {
          return (
            <Link
              href={path}
              key={idx}
              className={cn(
                "flex justify-center md:justify-normal  flex-1 md:flex-auto  items-center p-3 gap-2 rounded-full",
                isActive ? "bg-primary-light text-primary" : "text-text-light",
              )}
            >
              <div
                className={cn(
                  "p-2 rounded-full",
                  isActive
                    ? "bg-primary text-white"
                    : "bg-surface-light text-text-light",
                )}
              >
                {icon}
              </div>
              <p
                className={cn(
                  "text-inherit text-xs md:text-base hidden md:block",
                  isActive ? "" : "",
                )}
              >
                {label}
              </p>
            </Link>
          );
        }
      })}
    </nav>
  );
};

export default FootUserNavigation;
