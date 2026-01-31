"use client";
import { useEffect, useRef, useState } from "react";

type Options = {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
  once?: boolean;
};

export const useIntersectionObserver = <T extends HTMLElement>(
  options: Options = {},
) => {
  const {
    root = null,
    rootMargin = "0px",
    threshold = 0.4,
    once = true,
  } = options;

  const [visibleIndexes, setVisibleIndexes] = useState<number[]>([]);
  const elementsRef = useRef<(T | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const targetIndex = elementsRef.current.indexOf(entry.target as T);
          if (entry.isIntersecting) {
            setVisibleIndexes((prev) => {
              if (once && prev.includes(targetIndex)) return prev;
              return [...prev, targetIndex];
            });
          }
        });
      },
      { root, rootMargin, threshold },
    );

    elementsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [root, rootMargin, threshold, once]);

  const setRef = (el: T | null, index: number) => {
    elementsRef.current[index] = el;
  };

  return { setRef, visibleIndexes };
};
