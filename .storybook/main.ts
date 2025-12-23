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
    const isProd = process.env.NODE_ENV === "production";
    const localIdentName = isProd ? "[hash:base64:6]" : "[path][name]__[local]";

    const ensureCssModuleNaming = (rule: any) => {
      if (!rule) {
        return;
      }

      if (Array.isArray(rule.oneOf)) {
        rule.oneOf.forEach(ensureCssModuleNaming);
        return;
      }

      if (
        rule.test instanceof RegExp &&
        rule.test.test("test.module.css") &&
        Array.isArray(rule.use)
      ) {
        rule.use = rule.use.map((useEntry: any) => {
          if (
            typeof useEntry === "object" &&
            useEntry !== null &&
            typeof useEntry.loader === "string" &&
            useEntry.loader.includes("css-loader")
          ) {
            return {
              ...useEntry,
              options: {
                ...(useEntry.options || {}),
                modules: {
                  ...(useEntry.options?.modules || {}),
                  localIdentName,
                },
              },
            };
          }

          return useEntry;
        });
      }
    };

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
        new Set([...(config.resolve.extensions || []), ".ts", ".tsx"]),
      );
    }

    config.module.rules?.forEach(ensureCssModuleNaming);

    return config;
  },
};

export default config;
