import { useEffect } from "react";

export const useScrollToTop = (dependency) => {
  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    };

    const timer = setTimeout(scrollToTop, 100);
    return () => clearTimeout(timer);
  }, [dependency]);

  useEffect(() => {
    const handlePageLoad = () => {
      window.scrollTo(0, 0);
    };

    window.addEventListener("load", handlePageLoad);
    return () => window.removeEventListener("load", handlePageLoad);
  }, []);
};
