"use client";
import { useEffect } from "react";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import Loading from "../Components/Loading";
import { useAuthStore } from "../store/authStore";

const AppConfig = ({ children }: { children: React.ReactNode }) => {
  const { hydrate, hydrated, isLoggedIn, userData } = useAuthStore();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  // const formerLocation =
  //   searchParams.get("from") || userData?.is_host ? "/dashboard" : "/";
  const formerLocation = searchParams.get("from")
    ? searchParams.get("from")!
    : userData?.is_host
      ? "/dashboard"
      : "/";

  const isDashboardRoute = pathname.startsWith("/dashboard");
  const isUsersRoute = pathname.startsWith("/users");
  const isAuthRoute = pathname.startsWith("/auth");
  const isBecomeHostRoute = pathname === "/become-a-host";

  useEffect(() => {
    if (pathname !== "/" && pathname.endsWith("/")) {
      router.replace(pathname.replace(/\/+$/, ""));
    }
  }, [pathname, router]);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (pathname === "/dashboard/") {
      router.replace("/dashboard");
      return;
    }

    if (!hydrated) return;

    if (isLoggedIn && isAuthRoute) {
      router.replace(formerLocation);
    }

    if (isBecomeHostRoute) {
      if (!isLoggedIn) {
        router.push(`/auth/login?from=${encodeURIComponent(pathname)}`);
      }

      if (userData?.is_host) {
        router.replace("/dashboard");
      }
    }

    // if (!isLoggedIn && isDashboardRoute) {
    //   router.push(`/auth/login?from=${encodeURIComponent(pathname)}`);
    // }
    if (isUsersRoute) {
      if (!isLoggedIn) {
        router.push(`/auth/login?from=${encodeURIComponent(pathname)}`);
      }

      if (isLoggedIn && !userData?.is_guest) {
        router.replace("/dashboard");
        return;
      }
    }
    if (isDashboardRoute) {
      if (!isLoggedIn) {
        router.push(`/auth/login?from=${encodeURIComponent(pathname)}`);
      }

      if (isLoggedIn && !userData?.is_host) {
        router.replace("/");
        return;
      }
    }
  }, [
    pathname,
    hydrated,
    isLoggedIn,
    router,
    isDashboardRoute,
    isAuthRoute,
    isBecomeHostRoute,
    formerLocation,
  ]);

  useEffect(() => {
    if (hydrated && isLoggedIn && userData) {
    }
  }, [hydrated, isLoggedIn]);
  if (!hydrated) return <Loading />;
  if (!isLoggedIn && isDashboardRoute) return <Loading />;
  if (isLoggedIn && isAuthRoute) return <Loading />;

  return <>{children}</>;
};

export default AppConfig;
