import { getConfig, theme } from "@ot/config";
import type { Preview } from "@storybook/react-vite";
import React from "react";
import { MemoryRouter } from "react-router";
import { OTApolloProvider, ThemeProvider } from "ui";
import "./preview.css";

const config = getConfig();

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        // Guides first, then one folder per package (named by its import name,
        // without the @ot/ scope); inside a package, Overview comes first.
        order: [
          "Guides",
          [
            "Introduction",
            "Getting Started",
            "Architecture",
            "Theme & Colors",
            "Deployment Profile",
          ],
          "Packages",
          [
            "ui",
            ["Overview", "*"],
            "sections",
            ["Overview", "*"],
            "associations",
            ["Overview", "Integration", "*"],
            "config",
            ["Overview", "*"],
            "constants",
            ["Overview", "*"],
            "utils",
            ["Overview", "*"],
          ],
        ],
      },
    },
  },
  decorators: [
    (Story) =>
      React.createElement(
        MemoryRouter,
        { initialEntries: ["/"] },
        React.createElement(OTApolloProvider, {
          config,
          // biome-ignore lint/correctness/noChildrenProp: TODO: fix this
          children: React.createElement(ThemeProvider, {
            theme,
            // biome-ignore lint/correctness/noChildrenProp: TODO: fix this
            children: React.createElement(Story),
          }),
        })
      ),
  ],
};

export default preview;
