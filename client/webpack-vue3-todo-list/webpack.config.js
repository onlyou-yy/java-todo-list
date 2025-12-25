const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { VueLoaderPlugin } = require("vue-loader");

module.exports = {
  mode: "development",
  entry: path.resolve(__dirname, "./src/main.js"),
  output: {
    path: path.resolve(__dirname, "./dist"),
    filename: "js/[name].[hash:6].js",
    chunkFilename: "js/[name].chunk.[hash:6].js",
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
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
        test: /\.vue$/i,
        use: "vue-loader",
      },
      {
        test: /\.jsx?$/i,
        exclude: /node_modules/,
        use: "babel-loader",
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
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: "styles/[name].[hash:6][ext]",
      chunkFilename: "styles/[name].chunk.[hash:4][ext]",
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, "./src/index.html"),
      filename: "index.html",
    }),
    new VueLoaderPlugin(),
  ],
  devServer: {
    hot: "only",
    port: 4000,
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
