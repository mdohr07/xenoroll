module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("src/assets");
    return {
        dir: {
            input: "src", 
            output: "public", 
            includes: "_includes",
            data: "_data",
        },
        templateFormats: ["njk", "md", "html"],
        markupTemplatingEngine: "njk",
        htmlTemplateEngine: "njk",
    };
};