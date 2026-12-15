import dimensions from "./imageDimensions.json";

/** @param {string} src - Public path e.g. "/logo.webp" */
export function getImageSize(src) {
  return dimensions[src] ?? { width: 800, height: 600 };
}

export default dimensions;
