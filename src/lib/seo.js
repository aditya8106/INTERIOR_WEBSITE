import { useEffect } from "react";
function usePageMeta(title, description) {
  useEffect(() => {
    const fullTitle = title.includes("Atelier Verre") ? title : `${title} \u2014 Atelier Verre`;
    document.title = fullTitle;
    const updateMeta = (selector, attr, content) => {
      let el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attr, content);
      }
    };
    updateMeta('meta[name="description"]', "content", description);
    updateMeta('meta[property="og:title"]', "content", fullTitle);
    updateMeta('meta[property="og:description"]', "content", description);
    updateMeta('meta[name="twitter:title"]', "content", fullTitle);
    updateMeta('meta[name="twitter:description"]', "content", description);
  }, [title, description]);
}
export {
  usePageMeta
};
