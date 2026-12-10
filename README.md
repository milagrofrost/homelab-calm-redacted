# Homelab, described with FINOS CALM

A simplified example of a self-hosted lab written in
[CALM](https://calm.finos.org/) (Common Architecture Language Model). Names are
generic and details are left out on purpose.

## Try it

Needs Node.js.

    npm install -g @finos/calm-cli
    calm validate -a homelab.architecture.json
    calm validate -p patterns/example.pattern.json -a homelab.architecture.json
    calm docify -a homelab.architecture.json -o site
    cd site
    npm install
    npm start
