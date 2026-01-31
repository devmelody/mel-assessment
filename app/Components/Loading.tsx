"use client";
import { useEffect } from "react";

import AppIcon from "./AppIcon";

const Loading = () => {
  useEffect(() => {
    const originalStyle = getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-999">
      <div className="animate-pulse">
        <AppIcon />
      </div>
    </div>
  );
};

export default Loading;
