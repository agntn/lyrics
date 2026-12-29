import oxfmt from "@agntn/ox/oxfmt";
import oxlint from "@agntn/ox/oxlint";
import { defineConfig } from "vite-plus";

const [severity, readonlyOptions] = oxlint.rules["typescript/prefer-readonly-parameter-types"];

/** Lint, format and test run on Vite+. The build stays on obuild (`build.config.ts`). */
export default defineConfig({
  fmt: { ...oxfmt, ignorePatterns: ["dist"] },
  lint: {
    ...oxlint,
    rules: {
      ...oxlint.rules,
      "typescript/prefer-readonly-parameter-types": [
        severity,
        {
          ...readonlyOptions,
          allow: [
            ...readonlyOptions.allow,
            /* Public types and the provider itself. An internal type gets `readonly` instead. */
            {
              from: "file",
              name: [
                "ClientOptions",
                "FallbackResult",
                "Lyrics",
                "LyricsError",
                "Provider",
                "ProviderConfig",
                "ProviderListing",
                "ProviderOutcome",
                "SearchOptions",
                "SyncedLine",
                "TrackMatch",
                "TrackQuery",
              ],
            },
            /* `HTMLElement`, the page the HTML providers query, exported as `default`. */
            { from: "package", name: "default", package: "node-html-parser" },
          ],
        },
      ],
    },
    overrides: [
      {
        /* Tests build mutable doubles and need no API docs. */
        files: ["test/**/*.ts"],
        rules: {
          "jsdoc/require-param": "off",
          "jsdoc/require-returns": "off",
          "typescript/prefer-readonly-parameter-types": "off",
        },
      },
    ],
    ignorePatterns: ["dist"],
  },
  test: {
    include: ["test/**/*.test.ts"],
    setupFiles: ["./test/setup.ts"],
  },
});
