// Points the generated site at its published address and adds diagram zoom.
const fs = require('fs');
fs.copyFileSync('pages/zoom.js', 'site/zoom.js');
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
