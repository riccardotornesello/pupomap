/**
 * The database is not reachable while building the Docker image.
 * In that case (SKIP_BUILD_DATA=1) data-driven sections are rendered at
 * request time instead of being prerendered. On Vercel the database is
 * available at build time and everything is prerendered.
 */
export const skipBuildData = () => process.env.SKIP_BUILD_DATA === "1";
