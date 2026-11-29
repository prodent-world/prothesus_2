/** @type {import('next').NextConfig} */
const os = require('node:os');
const path = require("node:path");
const CopyWebpackPlugin = require("copy-webpack-plugin");
const nextConfig = {
  // matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
  experimental: {
    // esmExternals: true,
    esmExternals: 'loose',
    serverActions: true,
    serverComponentsExternalPackages: ['@react-pdf/renderer'],
  },
  webpack: (config, { dev, isServer, webpack, nextRuntime }) => {
    config.resolve.alias.canvas = false;
    config.resolve.alias.encoding = false;
    config.module.rules.push({
      test: /\.node/,
      use: 'raw-loader',
    });
    config.plugins.push(
      new CopyWebpackPlugin({
        patterns: [
          {
            from: path.join(
              path.dirname(require.resolve("pdfjs-dist/package.json")),
              "cmaps"
            ),
            to: "cmaps/",
          },
        ],
      })
    );
    return config;
  },
  images: {
    minimumCacheTTL: 60000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'clfksdrdwporqkvjweas.supabase.co',
      },
      {
        protocol: 'https',
        hostname: '*.googleusercontent.com'
      },
      {
        protocol: 'https',
        hostname: 'drive.google.com'
      },
      {
        protocol: 'https',
        hostname: 'drive.usercontent.google.com'
      }
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  swcMinify: false,
  // transpilePackages: ['@react-pdf/renderer'],


}

module.exports = nextConfig
