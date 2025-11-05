import { withPayload } from "@payloadcms/next/withPayload";
import { NextConfig } from "next";
const nextConfig: NextConfig = {
    serverExternalPackages: ["@payloadcms/db-sqlite"],
};

export default withPayload(nextConfig);
