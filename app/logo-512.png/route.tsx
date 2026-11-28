import { ImageResponse } from "next/og";
import { BrandMarkImage } from "@/lib/brand-image";

/** 512px PNG logo for Google Business Profile, schema.org `logo` and the manifest (spec §5). */
export function GET() {
  return new ImageResponse(<BrandMarkImage size={512} />, { width: 512, height: 512 });
}
