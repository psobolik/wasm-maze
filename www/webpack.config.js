const HtmlWebpackPlugin = require("html-webpack-plugin");
const path = require('path');

module.exports = {
    entry: "./bootstrap.js",
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ['style-loader', "css-loader"],
            },
        ],
    },
    output: {
        clean: true,
        path: path.resolve(__dirname, "dist"),
        filename: "bundle.js",
    },
    mode: "production",
    plugins: [
        new HtmlWebpackPlugin({
            title: "A MAZE",
            template: "templates/index.html"
        }),
    ],
    experiments: {
        asyncWebAssembly: true,
    },
};
