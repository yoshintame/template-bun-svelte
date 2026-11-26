import { oxfmt } from '@yoshintame/ox-config/oxfmt'
import type { Config } from 'prettier'

const {
  ignorePatterns: _ignorePatterns,
  sortImports: _sortImports,
  sortPackageJson: _sortPackageJson,
  ...style
} = oxfmt()

export default {
  ...style,
  plugins: ['prettier-plugin-svelte'],
} satisfies Config
