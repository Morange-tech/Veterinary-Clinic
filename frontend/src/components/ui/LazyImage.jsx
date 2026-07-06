import { useState, useEffect, useRef } from "react";

export default function LazyImage({
  src,
  alt,
  placeholder = "https://placehold.co/400x300?text=Image",
  className = "",
  containerClassName = "",
  ...imgProps
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hasError, setHasError] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "100px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const imageSrc = !src || hasError ? placeholder : src;

  return (
    <div ref={ref} className={`relative overflow-hidden ${containerClassName}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-slate-200 animate-pulse" />
      )}
      {isVisible && (
        <img
          src={imageSrc}
          alt={alt || ""}
          className={`transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"} ${className}`}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          {...imgProps}
        />
      )}
    </div>
  );
}
