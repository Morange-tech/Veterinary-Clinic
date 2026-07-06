import { useEffect } from "react";

export default function useDocumentTitle(title, suffix = "VetCare") {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} | ${suffix}` : suffix;
    return () => {
      document.title = previous;
    };
  }, [title, suffix]);
}
