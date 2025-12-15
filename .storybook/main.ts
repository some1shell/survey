import path from "path";
import type { StorybookConfig } from "@storybook/react-webpack5";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-essentials"],
  framework: {
    name: "@storybook/react-webpack5",
    options: {},
  },
  typescript: {
    check: false,
    reactDocgen: "react-docgen-typescript",
  },
  docs: {
    autodocs: "tag",
  },
  webpackFinal: async (config) => {
    if (!config.module) {
      config.module = { rules: [] };
    }

    config.module.rules = [
      ...(config.module.rules || []),
      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
        use: [
          {
            loader: require.resolve("babel-loader"),
            options: {
              configFile: path.resolve(__dirname, "../.babelrc"),
            },
          },
        ],
      },
    ];

    if (!config.resolve) {
      config.resolve = { extensions: [".ts", ".tsx", ".js"] };
    } else {
      config.resolve.extensions = Array.from(
        new Set([...(config.resolve.extensions || []), ".ts", ".tsx"])
      );
    }

    return config;
  },
};

export default config;
