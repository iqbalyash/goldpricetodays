import path from "node:path";
import { fileURLToPath } from "node:url";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

const appDir = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.join(appDir, "../.."),
  transpilePackages: ["@goldpricetodays/shared"],
  async redirects() {
    const countries =
      "pakistan|india|uae|saudi-arabia|usa|uk|canada|australia|singapore|malaysia|turkey|china|japan|germany|south-africa|egypt|bangladesh|qatar|kuwait|oman|switzerland|hong-kong|nepal|sri-lanka|thailand|indonesia|vietnam|philippines|south-korea|france|italy|spain|austria|mexico|brazil|new-zealand|bahrain|ghana";
    return [
      {
        source: `/:country(${countries})`,
        destination: "/gold-price/:country",
        permanent: true,
      },
      {
        source: `/:country(${countries})/:city`,
        destination: "/gold-price/:country/:city",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

if (process.env.NODE_ENV !== "production") {
  initOpenNextCloudflareForDev();
}
