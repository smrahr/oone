const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      { source: "/:page(work|studio|insights|contact)", destination: "/en/:page", permanent: false },
      { source: "/:section(project|portfolio)/:slug", destination: "/en/:section/:slug", permanent: false },
    ];
  },
};

export default nextConfig;
