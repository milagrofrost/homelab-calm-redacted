// Points the generated site at its published address and adds diagram zoom.
const fs = require('fs');
fs.copyFileSync('pages/zoom.js', 'site/zoom.js');

// Overview on the home page; the full diagram gets its own page.
const index = 'site/docs/index.md';
const text = fs.readFileSync(index, 'utf8');
const match = text.match(/## High Level Architecture\r?\n([\s\S]*?)(?=^## Nodes)/m);
if (!match) throw new Error('No architecture diagram found on the home page');
fs.writeFileSync('site/docs/full-diagram.md',
    '---\nid: full-diagram\ntitle: Full Diagram\n---\n\n# Full Diagram\n\n' + match[1]);
const overview = fs.readFileSync('pages/overview.md', 'utf8');
fs.writeFileSync(index, text.replace(match[0], () => overview));
const sidebars = 'site/sidebars.js';
const before = fs.readFileSync(sidebars, 'utf8');
const after = before.replace(/(label: 'Home',\s*\},)/, "$1\n        'full-diagram',");
if (after === before) throw new Error('Could not add the full diagram to the sidebar');
fs.writeFileSync(sidebars, after);
const base = process.env.BASE_PATH || '';
fs.appendFileSync('site/docusaurus.config.js', `
Object.assign(module.exports, {
    title: 'Homelab with CALM',
    url: ${JSON.stringify(process.env.SITE_URL)},
    baseUrl: ${JSON.stringify(base + '/')},
    stylesheets: [${JSON.stringify(base + '/css/custom.css')}],
    clientModules: [require.resolve('./zoom.js')],
});
`);
