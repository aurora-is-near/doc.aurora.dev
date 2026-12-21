const webpack = require('webpack');
const NodePolyfillPlugin = require('node-polyfill-webpack-plugin');
const dotenv = require('dotenv')

dotenv.config();

// Environment variables that may be inlined into the browser bundle.
const CLIENT_ENV_ALLOWLIST = ['NODE_ENV'];

module.exports = function (context, options) {
  return {
    name: 'custom-docusaurus-webpack-config-plugin',
    configureWebpack(config, isServer, utils) {
      return {
        resolve: {
          fallback: {
            http: require.resolve('stream-http'),
            fs: false,
            /*'process/browser': require.resolve('process/browser')*/
          },
        },
        plugins: [
          /*new webpack.ProvidePlugin({
            process: 'process/browser',
          }),*/
          /*new webpack.DefinePlugin({
            "process.versions.node": JSON.stringify(process.versions.node || "0.0.0"),
          }),*/
          // Only expose an explicit allowlist of build-time variables to the
          // client bundle. Never inline the whole process.env: anything listed
          // here becomes public JavaScript.
          new webpack.DefinePlugin({
            'process.env': JSON.stringify(
              Object.fromEntries(
                CLIENT_ENV_ALLOWLIST
                  .filter((key) => process.env[key] !== undefined)
                  .map((key) => [key, process.env[key]]),
              ),
            ),
          }),
          new NodePolyfillPlugin(),
        ],
      };
    },
  };
};