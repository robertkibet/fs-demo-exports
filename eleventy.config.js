/** @param {import("@11ty/eleventy").UserConfig} eleventyConfig */
module.exports = function (eleventyConfig) {
  // Static assets (Webflow export)
  eleventyConfig.addPassthroughCopy({
    css: "css",
    js: "js",
    images: "images",
    fonts: "fonts",
    "template-help": "template-help",
  });

  // Rebuild when assets change in dev
  eleventyConfig.addWatchTarget("./css/");
  eleventyConfig.addWatchTarget("./js/");

  // Pretty URLs without trailing-slash surprises in local serve
  eleventyConfig.setServerOptions({
    port: 8080,
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      layouts: "_layouts",
      output: "_site",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    templateFormats: ["njk", "html", "md"],
    pathPrefix: "/",
  };
};
