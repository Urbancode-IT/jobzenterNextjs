/**
 * Lightweight, data-free location helpers (safe for client components).
 * Jobzenter has ONE physical campus: Pallikaranai, Chennai.
 *   - "chennai"      -> default / city-wide search intent  (home: "/")
 *   - "pallikaranai" -> campus / local search intent       (home: "/pallikaranai")
 */

export const LOCATIONS = ["chennai", "pallikaranai"];
export const DEFAULT_LOCATION = "chennai";

export function normalizeLocation(location) {
  return LOCATIONS.includes(location) ? location : DEFAULT_LOCATION;
}

export function categorySuffix(location = DEFAULT_LOCATION) {
  return `-course-in-${normalizeLocation(location)}`;
}

export function courseSuffix(location = DEFAULT_LOCATION) {
  return `-training-in-${normalizeLocation(location)}`;
}

/** Home path for a location: "/" for chennai, "/pallikaranai" for pallikaranai */
export function homePathFor(location = DEFAULT_LOCATION) {
  return normalizeLocation(location) === "pallikaranai" ? "/pallikaranai" : "/";
}

/** Courses index path: "/courses" for chennai, "/courses/pallikaranai" for pallikaranai */
export function coursesIndexPath(location = DEFAULT_LOCATION) {
  return normalizeLocation(location) === "pallikaranai"
    ? "/courses/pallikaranai"
    : "/courses";
}

/** Study Abroad landing: "/study-abroad/chennai" | "/study-abroad/pallikaranai" */
export function studyAbroadPath(location = DEFAULT_LOCATION) {
  return `/study-abroad/${normalizeLocation(location)}`;
}

/** Online compiler: "/compiler/chennai" | "/compiler/pallikaranai" (hash routes follow, e.g. #/problems) */
export function compilerPath(location = DEFAULT_LOCATION) {
  return `/compiler/${normalizeLocation(location)}`;
}

/** Detect location from any pathname (used by client components such as Footer). */
export function locationFromPathname(pathname = "") {
  const p = String(pathname || "").toLowerCase();
  if (
    p === "/pallikaranai" ||
    p === "/courses/pallikaranai" ||
    p === "/study-abroad/pallikaranai" ||
    p === "/compiler/pallikaranai" ||
    p.endsWith("-in-pallikaranai")
  ) {
    return "pallikaranai";
  }
  return "chennai";
}
