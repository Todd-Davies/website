function userMarkdownSetup(md) {
  // The md parameter stands for the markdown-it instance used throughout the site generator.
  // Feel free to add any plugin you want here instead of /.eleventy.js
}
function userEleventySetup(eleventyConfig) {
  // The eleventyConfig parameter stands for the the config instantiated in /.eleventy.js.
  // Feel free to add any plugin you want here instead of /.eleventy.js

  // Published blog posts, oldest first. Used by the RSS feed (src/site/feed.njk).
  eleventyConfig.addCollection("blogPosts", function (collectionApi) {
    const time = (post) =>
      new Date(post.data.updated || post.data.created || post.date).getTime();
    return collectionApi
      .getFilteredByGlob("./src/site/notes/2.Outputs/2.4.Website/Blog/*.md")
      .sort((a, b) => time(a) - time(b));
  });
}
exports.userMarkdownSetup = userMarkdownSetup;
exports.userEleventySetup = userEleventySetup;
