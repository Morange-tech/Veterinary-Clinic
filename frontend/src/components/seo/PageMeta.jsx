import { useEffect } from "react";

const defaultMeta = {
  title: "VetCare - Veterinary Care Platform",
  description:
    "Book appointments, manage pet records, shop pet products, and receive notifications — all in one place.",
  keywords: "veterinary, pet care, vet, appointments, pet shop, Cameroon",
  ogType: "website",
  ogImage: "/og-image.png",
};

export default function PageMeta({
  title = defaultMeta.title,
  description = defaultMeta.description,
  keywords = defaultMeta.keywords,
  ogType = defaultMeta.ogType,
  ogImage = defaultMeta.ogImage,
}) {
  const fullTitle = title === defaultMeta.title ? title : `${title} | VetCare`;

  useEffect(() => {
    const setMeta = (name, content, key = "name") => {
      let tag = document.querySelector(`meta[${key}="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(key, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    document.title = fullTitle;
    setMeta("description", description);
    setMeta("keywords", keywords);
    setMeta("og:title", fullTitle, "property");
    setMeta("og:description", description, "property");
    setMeta("og:type", ogType, "property");
    setMeta("og:image", ogImage, "property");
    setMeta("twitter:card", "summary_large_image");
  }, [fullTitle, description, keywords, ogType, ogImage]);

  return null;
}
