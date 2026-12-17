import js from '@eslint/js'
import globals from 'globals'
export default [{files:['scripts/**/*.mjs','src/**/*.mjs','public/*.{js,mjs}'],languageOptions:{globals:{...globals.browser,...globals.node}},rules:{...js.configs.recommended.rules,'no-unused-vars':'warn'}}]
