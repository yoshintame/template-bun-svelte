import type { Config } from 'prettier'

const config: Config = {
  plugins: ['prettier-plugin-svelte'],
  printWidth: 80,
  semi: false,
  singleQuote: true,
}

export default config
