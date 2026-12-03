/**
 * What a copy of the game can list. The repository carries the two RISE layouts and prototype cars;
 * the rest of the official catalogue is served from librecorsa.org's public asset paths.
 *
 * Vercel builds set NEXT_PUBLIC_HOSTED_CONTENT=1 and proxy /cars/* and /tracks/* to the official
 * asset host (vercel.json). Local clones remain limited to the files they actually contain unless
 * the developer explicitly opts in.
 */
export const HOSTED_CONTENT = process.env.NEXT_PUBLIC_HOSTED_CONTENT === "1";

/** The cars in the repository: both F1 prototypes ship with their models and sound banks */
export const REPO_CAR_IDS: ReadonlySet<string> = new Set(["lc26", "lc25"]);

/** The circuits in the repository */
export const REPO_TRACK_IDS: ReadonlySet<string> = new Set(["rwanda_official_short", "rwanda_official"]);

/** Whether this copy lists a car */
export const carListed = (id: string): boolean => HOSTED_CONTENT || REPO_CAR_IDS.has(id);

/** Whether this copy lists a circuit */
export const trackListed = (id: string): boolean => HOSTED_CONTENT || REPO_TRACK_IDS.has(id);
