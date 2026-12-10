## Overview

Drawn by hand to show the shape of the lab.

```mermaid
flowchart TB
    away["Remote user"]
    home["Home user"]
    cf["Cloudflare<br/>sign-in and tunnel"]
    router["Router<br/>network and DNS"]

    subgraph host["Hypervisor host (Proxmox VE)"]
        k8s["Kubernetes cluster<br/>virtual machines running the apps"]
    end

    nas[("Storage server<br/>app data")]

    away -->|web| cf
    home --> router
    cf -->|published apps| k8s
    router <-->|app traffic| k8s
    k8s -->|app data| nas
```

[See the full diagram with every component](./full-diagram.md)

