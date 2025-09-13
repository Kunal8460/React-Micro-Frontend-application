const { ModuleFederationPlugin } = require('webpack').container;
const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
module.exports = {
  entry: './src/index.js',
  mode: 'development',
  devServer: {
    port: 3001,
    open: true,
    hot: true,
    historyApiFallback: true,
    static: {
      directory: path.join(__dirname, 'dist'),
    },
  },
  output: {
    // publicPath: "http://localhost:3001/",
    // clean: true
    path: path.resolve(__dirname, 'dist'), // output to shared folder
    filename: '[name].js',
    publicPath: 'auto',
    clean: true, // cleans folder on each build
  },
  optimization: {
    splitChunks: false, //  Important: Prevent multiple chunks with the same name
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'sharedComponents',
      filename: 'remoteEntry.js',
      exposes: {
        './PostList': './src/PostList',
        './UserList': './src/UserList',
        './CommentList': './src/CommentList',
      },
      shared: {
        react: { singleton: true, requiredVersion: '18.2.0', eager: true },
        'react-dom': {
          singleton: true,
          requiredVersion: '18.2.0',
          eager: true,
        },
      },
    }),
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),
  ],
  // 🔑 Enables proper debugging in browser dev tools
  devtool: 'eval-source-map',
};
