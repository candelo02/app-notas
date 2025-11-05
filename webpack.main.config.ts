import path from 'path';
import type { Configuration } from 'webpack';

import { rules } from './webpack.rules';

export const mainConfig: Configuration = {
  /**
   * This is the main entry point for your application, it's the first file
   * that runs in the main process.
   */
  entry: './src/index.ts',
  // Put your normal webpack config below here
  module: {
    rules,
  },
  resolve: {
    extensions: ['.js', '.ts', '.jsx', '.tsx', '.css', '.json'],
    alias: {
      "@": path.resolve(__dirname, 'src')
    }
  },
  node: {
    __dirname: false,
    __filename: false,
  },
  ignoreWarnings: [
    {
      module: /node_modules\/@editorjs\/checklist/,
    },
  ],
};
