/** @type {import('next').NextConfig} */
const nextConfig = {
  // Media currently sits in S3: binary-s3-bucket, ap-south-1, under /binaryUploads/.
  // Both URL spellings are in use on the live site; normalise to the regional one.
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'binary-s3-bucket.s3.ap-south-1.amazonaws.com' },
      { protocol: 'https', hostname: 'binary-s3-bucket.s3.amazonaws.com' },
    ],
  },
  async redirects() {
    return [
      // URLs change only where the live site already redirects. Everything else is preserved.
      { source: '/index', destination: '/', permanent: true },
      { source: '/solution/cloud-managed-services', destination: '/cloud-managed-solution', permanent: true },
    ];
  },
};
export default nextConfig;
