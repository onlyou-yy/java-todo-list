const path = require("path");
const { VueLoaderPlugin } = require("vue-loader");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { DefinePlugin } = require("webpack");

module.exports = {
  mode: process.env.NODE_ENV || "development",
  entry: path.resolve(process.cwd(), "./src/index.js"),
  output: {
    path: path.resolve(process.cwd(), "./dist"),
    filename: "js/[name].[hash:6].js",
    chunkFilename: "js/[name].chunk.[hash:4].js",
  },
  module: {
    rules: [
      {
        test: /\.vue$/i,
        use: "vue-loader",
      },
      {
        test: /\.css/i,
        use: [MiniCssExtractPlugin.loader, "css-loader", "postcss-loader"],
      },
      {
        test: /\.less$/i,
        use: [
          MiniCssExtractPlugin.loader,
          "css-loader",
          "postcss-loader",
          "less-loader",
        ],
      },
      {
        test: /\.(png|jpe?g|gif|webp|svg)$/i,
        type: "asset",
        generator: {
          filename: "img/[name].[hash:6][ext]",
        },
      },
      {
        test: /\.(ttf|woff2|eof)$/i,
        type: "asset",
        generator: {
          filename: "font/[name].[hash:6][ext]",
        },
      },
      {
        test: /\.jsx?$/i,
        exclude: /node_modules/,
        use: "babel-loader",
      },
    ],
  },
  plugins: [
    new DefinePlugin({
      // 修改 BASE_URL 为 "/"
      BASE_URL: JSON.stringify("/"),
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(process.cwd(), "./src/index.html"),
      filename: "index.html",
      inject: "body",
    }),
    new MiniCssExtractPlugin({
      filename: "styles/[name].[hash:6].css",
    }),
    new VueLoaderPlugin(),
  ],
  devtool: "cheap-module-source-map",
  devServer: {
    hot: "only",
    port: "3000",
    compress: true,
    proxy: [
      {
        context: ["/api"],
        target: "http://test.com",
        changeOrigin: true,
        pathRewrite: {
          "/api": "",
        },
      },
    ],
  },
};
