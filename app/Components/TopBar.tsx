"use client";

import { usePathname } from "next/navigation";
import Container from "./Container";
import Logo from "./Logo";
import { Bell, Menu, User } from "lucide-react";
import AppLink from "./AppLink";
import { appNavigation } from "../constants/navigations";
import Link from "next/link";
import { cn } from "../lib/helpers";
import { useAuthStore } from "../store/authStore";

const TopBar = () => {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");
  const visibleRegisteryourhome = !isDashboard;
  const { isLoggedIn } = useAuthStore();

  return (
    <nav className="bg-white py-4">
      <Container className="flex items-center justify-between">
        <Link href={isDashboard ? "/dashboard" : "/"}>
          <Logo />
        </Link>
        {isDashboard && (
          <div className="xl:flex items-center gap-2 hidden ">
            {appNavigation.map(({ path, locate, icon, label }, idx) => {
              const isActive =
                path === "/dashboard"
                  ? pathname === path
                  : pathname.startsWith(path);
              if (locate === "host") {
                return (
                  <Link
                    href={path}
                    key={idx}
                    className={cn(
                      "flex items-center tracking-tight gap-1.5 p-1.5 px-3 text-sm rounded-full",
                      isActive ? "text-white bg-primary" : "",
                    )}
                  >
                    {icon}
                    {label}
                  </Link>
                );
              } else return null;
            })}
          </div>
        )}
        <div className="flex items-center gap-3">
          {visibleRegisteryourhome && (
            <AppLink
              href={"/hosting"}
              className="text-text tracking-tight font-medium hidden xl:block"
            >
              Register your home
            </AppLink>
          )}
          {isLoggedIn && (
            <div className="relative p-1">
              <div className="absolute top-0 right-0">
                <div className="size-2 rounded-full bg-primary"></div>
              </div>
              <Bell size={20} />
            </div>
          )}
          {isLoggedIn && (
            <div
              className=" rounded-lg cursor-pointer hidden xl:block"
              tabIndex={0}
            >
              <div className="p-3 bg-surface-dark/20 rounded-full">
                <User size={16} />
              </div>
            </div>
          )}
          {!isLoggedIn && <AppLink href={"/auth/login"}>Login</AppLink>}
          <div
            className="border border-border-default rounded-lg cursor-pointer xl:hidden p-2"
            tabIndex={0}
          >
            <div>
              <Menu size={20} strokeWidth={2} />
            </div>
          </div>
        </div>
      </Container>
    </nav>
  );
};

export default TopBar;
