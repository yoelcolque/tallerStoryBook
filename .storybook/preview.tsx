import type { Preview } from "@storybook/react-vite";
import * as a11yAddonAnnotations from "@storybook/addon-a11y/preview";
import { setProjectAnnotations } from "@storybook/react-vite";
import ThemeProvider from "../src/theme/ThemeProvider"; // tu provider
import React from "react";

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProvider>
        <Story />
      </ThemeProvider>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo", // podés cambiar a 'error' para CI
    },
  },
};

// aplica las anotaciones de a11y + las tuyas
setProjectAnnotations([a11yAddonAnnotations, preview]);

export default preview;
