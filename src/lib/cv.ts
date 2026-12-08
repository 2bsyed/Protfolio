import fs from "fs";
import path from "path";
import { getCvPublicPath, SITE_CONFIG } from "@/config/site";

export interface CvAvailability {
  available: boolean;
  filename: string;
  publicPath: string;
}

export function getCvAvailability(): CvAvailability {
  const filename = SITE_CONFIG.cv.filename;
  const diskPath = path.join(
    process.cwd(),
    "public",
    SITE_CONFIG.cv.directory,
    filename
  );

  let available = false;
  try {
    available = fs.existsSync(diskPath) && fs.statSync(diskPath).isFile();
  } catch {
    available = false;
  }

  return {
    available,
    filename,
    publicPath: getCvPublicPath(),
  };
}
