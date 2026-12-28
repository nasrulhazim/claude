// npm install && npm run build -> ../flow-map-viewer.html, the page that flow-map.mjs fills with a project's data.
import { readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';

const at = (p) => new URL(p, import.meta.url);
const js = (await build({ entryPoints: ['app.jsx'], bundle: true, minify: true, write: false, format: 'iife', jsx: 'automatic', legalComments: 'inline', define: { 'process.env.NODE_ENV': '"production"' } })).outputFiles[0].text.replaceAll('</script', '<\\/script');
const font = (family, pkg, weight) => `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${readFileSync(at(`node_modules/@fontsource/${pkg}/files/${pkg}-latin-${weight}-normal.woff2`), 'base64')})}`;
const css = [font('Barlow', 'barlow', 400), font('Barlow', 'barlow', 600), font('Barlow Condensed', 'barlow-condensed', 600), readFileSync(at('node_modules/@xyflow/react/dist/style.css'), 'utf8'), readFileSync(at('app.css'), 'utf8')].join('\n');
writeFileSync(at('../flow-map-viewer.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{name}} flow map</title>
<meta name="claude:search" content="A flow map of {{name}}: each use case, then its flow, its actions and its mockups, for the current and the future state, with what changes and an audit of each requirement.">
<!-- Built from viewer/ in the toolkit. Bundles React and React Flow (MIT) and the Barlow fonts (OFL 1.1). -->
<style>${css}</style></head><body><div id="root"></div><script>window.MAP="{{data}}"</script><script>${js}</script></body></html>
`);
console.log('Wrote flow-map-viewer.html');
