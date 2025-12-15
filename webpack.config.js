const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");

/** @type {import('webpack').Configuration} */
module.exports = (_, argv = {}) => {
  const isDev = argv.mode === "development";

  return {
    entry: path.resolve(__dirname, "src", "index.tsx"),
    output: {
      path: path.resolve(__dirname, "dist"),
      filename: isDev ? "bundle.js" : "bundle.[contenthash].js",
      publicPath: "/",
      assetModuleFilename: "assets/[name][hash][ext][query]",
      clean: true,
    },
    resolve: {
      extensions: [".tsx", ".ts", ".jsx", ".js"],
    },
    module: {
      rules: [
        {
          test: /\.[jt]sx?$/,
          exclude: /node_modules/,
          use: {
            loader: "babel-loader",
            options: {
              cacheDirectory: true,
            },
          },
        },
        {
          test: /\.module\.css$/i,
          use: [
            isDev ? "style-loader" : MiniCssExtractPlugin.loader,
            {
              loader: "css-loader",
              options: {
                modules: {
                  localIdentName: isDev ? "[path][name]__[local]" : "[hash:base64:6]",
                },
              },
            },
          ],
        },
        {
          test: /\.css$/i,
          exclude: /\.module\.css$/i,
          use: [isDev ? "style-loader" : MiniCssExtractPlugin.loader, "css-loader"],
        },
        {
          test: /\.(png|jpe?g|gif|svg|woff2?|eot|ttf)$/i,
          type: "asset",
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, "public", "index.html"),
        filename: "index.html",
      }),

      !isDev &&
        new MiniCssExtractPlugin({
          filename: "[name].[contenthash].css",
        }),

      !isDev &&
        new CopyWebpackPlugin({
          patterns: [
            {
              from: path.resolve(__dirname, "public"),
              to: path.resolve(__dirname, "dist"),
              globOptions: {
                ignore: ["**/index.html"],
              },
            },
          ],
        }),
    ].filter(Boolean),
    devtool: isDev ? "cheap-module-source-map" : "source-map",
    devServer: {
      static: {
        directory: path.resolve(__dirname, "public"),
        publicPath: "/",
        watch: true,
      },
      hot: true,
      historyApiFallback: true,
      port: 3000,
      open: true,
    },
  };
};
