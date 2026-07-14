import fs from "fs";
import path from "path";

const IMAGE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"];

/**
 * Reads all image files from public/screenshots/ at build time.
 * Add screenshots to that folder — they appear automatically on the site.
 */
export function getScreenshots(): string[] {
  const screenshotsDir = path.join(process.cwd(), "public", "screenshots");

  if (!fs.existsSync(screenshotsDir)) {
    return [];
  }

  return fs
    .readdirSync(screenshotsDir)
    .filter((file) => {
      const ext = path.extname(file).toLowerCase();
      return IMAGE_EXTENSIONS.includes(ext);
    })
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => `/screenshots/${file}`);
}
