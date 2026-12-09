// next/image's default loader rewrites src to /_next/image?url=..., an
// endpoint only a running Next server has. Outside Next, serve images as-is
// (the same as `images: { unoptimized: true }` in next.config).
import { imageConfigDefault } from "next/dist/shared/lib/image-config";
(globalThis as unknown as { process: { env: Record<string, unknown> } }).process.env.__NEXT_IMAGE_OPTS = {
  ...imageConfigDefault,
  unoptimized: true,
};
export {};
