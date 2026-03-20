import type { NextConfig } from "next";
import { withMicrofrontends } from "@turbo-microfrontends/sdk/next/config";

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default withMicrofrontends(nextConfig, {
  appName: "docs",
  configPath: "../../microfrontends.json",
  debug: true,
}) as NextConfig;
