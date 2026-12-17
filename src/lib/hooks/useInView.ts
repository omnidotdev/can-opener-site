import { useEffect, useRef, useState } from "react";

/**
 * Report whether an element has scrolled into view. Latches on the first hit
 * so entrance animations play once
 */
const useInView = <T extends Element = HTMLDivElement>(
  rootMargin = "0px 0px -15% 0px",
) => {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;

    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView };
};

export default useInView;
