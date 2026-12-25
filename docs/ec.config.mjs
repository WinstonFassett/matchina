import { ExpressiveCodeTheme } from '@astrojs/starlight/expressive-code';
import matchinaLight from './src/styles/code-themes/matchina-light.json' with { type: 'json' };
import matchinaDark from './src/styles/code-themes/matchina-dark.json' with { type: 'json' };
import pluginTwoslash from 'expressive-code-twoslash';
import { pluginCodeCut } from './src/lib/code-cut.mjs';

/** @type {import('@astrojs/starlight/expressive-code').StarlightExpressiveCodeOptions} */
export default {
  // Custom muted pair: accent-family blues for keywords/functions, a warm ochre for
  // literals, no purple. Palette lives in src/styles/code-themes/*.json.
  themes: [new ExpressiveCodeTheme(matchinaLight), new ExpressiveCodeTheme(matchinaDark)],
  useDarkModeMediaQuery: false,
  themeCssSelector: (theme) =>
    theme.type === 'dark' ? '[data-theme$="dark"]' : ':root',
  styleOverrides: {
    borderRadius: '0',
    frames: {
      // Editorial is flat: no drop shadow on frames, no macOS window dots.
      frameBoxShadowCssValue: 'none',
      terminalTitlebarDotsOpacity: '0',
    },
  },
  plugins: [pluginCodeCut(), pluginTwoslash({ includeJsDoc: false })],
};
