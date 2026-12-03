/**
 * This Chromebook fork uses LibreCorsa's public asset host for the complete official catalogue.
 * Keep this enabled at build time as well as runtime: car and circuit registries are filtered
 * while the static site is compiled, so relying on a deployment environment flag can hide them.
 */
export const HOSTED_CONTENT = true;

/** The cars in the repository: both F1 prototypes ship with their models and sound banks */
export const REPO_CAR_IDS: ReadonlySet<string> = new Set(["lc26", "lc25"]);

/** The circuits in the repository */
export const REPO_TRACK_IDS: ReadonlySet<string> = new Set(["rwanda_official_short", "rwanda_official"]);

/** Whether this copy lists a car */
export const carListed = (id: string): boolean => HOSTED_CONTENT || REPO_CAR_IDS.has(id);

/** Whether this copy lists a circuit */
export const trackListed = (id: string): boolean => HOSTED_CONTENT || REPO_TRACK_IDS.has(id);
