import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Vinícius — Second Brain",
    pageTitleSuffix: " | Second Brain",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "pt-BR",
    baseUrl: "vsanrocha.github.io/second-brain",
    ignorePatterns: ["private", "templates", ".obsidian", ".claude", "04 - ARCHIVES"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Inter",
        body: "Inter",
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#f8f8f2",
          lightgray: "#e8e8e0",
          gray: "#9999a0",
          darkgray: "#3a3a4a",
          dark: "#1a1a2e",
          secondary: "#6c63ff",
          tertiary: "#a78bfa",
          highlight: "rgba(108, 99, 255, 0.08)",
          textHighlight: "#fde68a88",
        },
        darkMode: {
          light: "#0d0d1a",
          lightgray: "#1e1e2e",
          gray: "#585880",
          darkgray: "#cdd6f4",
          dark: "#e8e8f0",
          secondary: "#a78bfa",
          tertiary: "#7c3aed",
          highlight: "rgba(167, 139, 250, 0.1)",
          textHighlight: "#7c3aed44",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
