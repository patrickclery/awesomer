# Awesome Homelab

> Your homelab, as a Git repository: free tools, real configs, and guides for self-hosting with GitOps.

[Home](../README.md) | [Live site ↗](https://patrickclery.com/awesomer/l/homelab/) | [Source ↗](https://github.com/Minh141120/awesome-homelab)

## Top 10 Trending

| # | Repo | Stars | 7d | 30d | 90d |
|---|------|-------|----|-----|-----|
| 1 | [Vaultwarden](../r/dani-garcia~vaultwarden.md) | 73,324 | +463 | +1,742 | +5,112 |
| 2 | [doco-cd](../r/kimdre~doco-cd.md) | 2,196 | +317 | +379 | +515 |
| 3 | [Paperless-ngx](../r/paperless-ngx~paperless-ngx.md) | 49,738 | +287 | +1,103 | +3,655 |
| 4 | [Uptime Kuma](../r/louislam~uptime-kuma.md) | 95,938 | +215 | +1,110 | +4,068 |
| 5 | [awesome-scalability](../r/binhnguyennus~awesome-scalability.md) | 76,808 | +194 | +798 | +2,464 |
| 6 | [NetBird](../r/netbirdio~netbird.md) | 32,109 | +191 | +849 | +2,559 |
| 7 | [Corvus](../r/corvus-gateway~corvus.md) | 489 | +182 | +448 |  |
| 8 | [AdGuard Home](../r/adguardteam~adguardhome.md) | 39,563 | +175 | +752 | +2,482 |
| 9 | [Pocket ID](../r/pocket-id~pocket-id.md) | 11,254 | +169 | +778 | +2,013 |
| 10 | [age](../r/filosottile~age.md) | 25,088 | +114 | +633 | +1,366 |

## Table of Contents

- [00 Hardware](#00-hardware)
- [01 Infrastructure](#01-infrastructure)
- [02 Bootstrap](#02-bootstrap)
- [03 GitOps](#03-gitops)
- [04 Secrets](#04-secrets)
- [05 Network](#05-network)
- [06 Storage](#06-storage)
- [07 Observability](#07-observability)
- [08 Identity](#08-identity)
- [09 Automation](#09-automation)
- [10 Apps](#10-apps)
- [Community](#community)
- [No Kubernetes? GitOps works for Docker Compose too](#no-kubernetes-gitops-works-for-docker-compose-too)
- [Real Repos](#real-repos)
- [Start Here](#start-here)

## 00 Hardware

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [geerlingguy/mini-rack](../r/geerlingguy~mini-rack.md) | Miniature rack builds, for portable or compact Homelabs. | 4,185 | +13 |
| [geerlingguy/sbc-reviews](../r/geerlingguy~sbc-reviews.md) | Jeff Geerling's SBC review data - Raspberry Pi, Radxa, Orange Pi, etc. | 1,023 | +2 |
| [ST1600FM0013 528-byte sector notes](https://github.com/nks-hub/st1600fm0013-528b-sectors) | Notes and tools for running IBM-branded Seagate SAS SSDs locked to 528-byte sectors on Linux: reformat guide, sd-driver  | 0 | +0 |

[Back to top](#awesome-homelab)

## 01 Infrastructure

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [MyXterm](../r/adramelech~myxterm.md) | Free, open-source SSH client and connection manager for macOS, Windows and Linux: tabbed SSH, Telnet and serial, SFTP pa | 387 | +76 |
| [community-scripts/ProxmoxVE](../r/community-scripts~proxmoxve.md) | Proxmox VE Helper-Scripts (Community Edition)  | 30,437 | +63 |
| [bpg/terraform-provider-proxmox](../r/bpg~terraform-provider-proxmox.md) | Terraform / OpenTofu Provider for Proxmox VE | 2,366 | +8 |
| [Spug](../r/openspug~spug.md) | Spug is a lightweight agent-free automatic operation and maintenance platform designed for small and medium-sized enterp | 11,145 | +7 |
| [VirtoMir](https://github.com/onurbaydas/VirtoMir) | A Detailed Control Deck for Virtual Environments - modern, deep, web UI for KVM/QEMU/libvirt | 32 | +7 |
| [ChristianLempa/boilerplates](../r/christianlempa~boilerplates.md) | Create reusable templates and turn them into configurable workloads for homelabs and self-hosted infrastructure. Free an | 8,031 | +3 |
| [Ansible](../r/ansible-collections~community.general.md) | Ansible Community General Collection | 1,097 | +2 |
| [Clamshell](https://github.com/vidde7/clamshell) | Turn your Windows 11 laptop into a lid-closed home server with one switch. Native desktop app, web dashboard, and option | 1 | +1 |
| [ZeroLog Migrate](https://github.com/ZerologCH/zerolog-migrate) | VMware-to-Proxmox VE migration planner (client-side WebAssembly, no uploads) and local Rust runner for cold and warm mig | 1 | +1 |
| [lae/ansible-role-proxmox](../r/lae~ansible-role-proxmox.md) | IaC for Proxmox VE clusters. | 698 | +0 |
| [ShellLeap](https://github.com/shareefsakk2/shellleap) | Free, open-source SSH and SFTP client for Linux, Windows and Mac, with saved hosts, an encrypted vault, jump hosts and p | 9 | +0 |
| [Telmate/terraform-provider-proxmox](../r/telmate~terraform-provider-proxmox.md) | Terraform provider plugin for proxmox | 2,969 | +0 |
| [vz](https://github.com/rayanparsa/vz) | Network labs on your Mac from one YAML file: real VMs, switches and cables on Apple's Virtualization framework and vmnet | 9 | +0 |

[Back to top](#awesome-homelab)

## 02 Bootstrap

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [kind](../r/kubernetes-sigs~kind.md) | Kubernetes IN Docker - local clusters for testing Kubernetes | 15,712 | +10 |
| [timothystewart6/k3s-ansible](../r/timothystewart6~k3s-ansible.md) | The easiest way to bootstrap a self-hosted High Availability Kubernetes cluster.  A fully automated HA k3s etcd install  | 3,044 | +4 |
| [topf](../r/postfinance~topf.md) | Talos orchestrator by PostFinance | 254 | +4 |
| [tuppr](../r/home-operations~tuppr.md) | Kubernetes controller to upgrade Talos and Kubernetes | 384 | +4 |
| [onedr0p/cluster-template](../r/onedr0p~cluster-template.md) | A template for deploying a Talos Kubernetes cluster including Flux for GitOps | 2,852 | +1 |
| [talstomize](https://github.com/mirceanton/talstomize) | Like kustomize, but for Talos! | 43 | +1 |
| [siderolabs/terraform-provider-talos](../r/siderolabs~terraform-provider-talos.md) | Generate and apply Talos machine configs from OpenTofu. | 299 | +0 |

[Back to top](#awesome-homelab)

## 03 GitOps

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Reloader](../r/stakater~reloader.md) | A Kubernetes controller to watch changes in ConfigMap and Secrets and do rolling upgrades on Pods with their associated  | 10,658 | +12 |
| [home-operations/containers](../r/home-operations~containers.md) | Community project for building application containers | 451 | +1 |

[Back to top](#awesome-homelab)

## 04 Secrets

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [age](../r/filosottile~age.md) | A simple, modern and secure encryption tool (and Go library) with small explicit keys, no config options, and UNIX-style | 25,088 | +114 |
| [SOPS](../r/getsops~sops.md) | Simple and flexible tool for managing secrets | 24,152 | +59 |

[Back to top](#awesome-homelab)

## 05 Network

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [NetBird](../r/netbirdio~netbird.md) | NetBird securely connects people, machines and AI agents across any network with one identity-based Zero Trust platform. | 32,109 | +191 |
| [Corvus](../r/corvus-gateway~corvus.md) | Corvus AWPG: open-source, self-hosted reverse proxy with a built-in WAF. Free SSL, attack blocking, automatic bans, rate | 489 | +182 |
| [AdGuard Home](../r/adguardteam~adguardhome.md) | Network-wide ads & trackers blocking DNS server | 39,563 | +175 |
| [Pangolin](../r/fosrl~pangolin.md) | Open-source reverse proxy and VPN replacement built on WireGuard®. Identity-aware, zero-trust access to private apps, se | 24,408 | +76 |
| [tailmux](../r/growlyx~tailmux.md) | Stay on multiple Tailscale tailnets at once! | 561 | +18 |
| [external-dns](../r/kubernetes-sigs~external-dns.md) | Configure external DNS servers dynamically from Kubernetes resources | 9,193 | +6 |
| [rfrp](https://github.com/HuChengSheng/rfrp) | rfrp — A high-performance, frp-compatible reverse proxy written in Rust. | 9 | +6 |
| [Zorven](https://github.com/tkodcumpeg4/zorven) | Self-hosted, open-source reverse proxy and secure tunneling platform — a Cloudflare Tunnel / ngrok alternative you fully | 12 | +0 |

[Back to top](#awesome-homelab)

## 06 Storage

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [s3-orchestrator](https://github.com/afreidah/s3-orchestrator) | Storage orchestration layer presenting many S3/blob providers as a single S3 endpoint, keeping a configurable number of  | 96 | +6 |
| [OpenEBS](../r/openebs~openebs.md) | A popular & widely deployed Open Source Container Native Storage platform for Stateful Persistent Applications on Kubern | 9,867 | +4 |
| [kopiur](../r/home-operations~kopiur.md) | A Kopia-native Kubernetes backup operator written in Rust | 162 | +3 |
| [DockNest](https://github.com/DahanItamar/DockNest) | Self-hosted Docker backup and restore with a visual server map. Encrypted backups to SFTP, S3, Google Drive, OneDrive, D | 85 | +1 |
| [Piraeus Operator](../r/piraeusdatastore~piraeus-operator.md) | The Piraeus Operator manages LINSTOR clusters in Kubernetes. | 575 | +0 |

[Back to top](#awesome-homelab)

## 07 Observability

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Uptime Kuma](../r/louislam~uptime-kuma.md) | A fancy self-hosted monitoring tool | 95,938 | +215 |
| [VictoriaMetrics](../r/victoriametrics~victoriametrics.md) | VictoriaMetrics: fast, cost-effective monitoring solution and time series database | 18,429 | +49 |
| [SolidPing](https://github.com/fclairamb/solidping) | The next step after Uptime Kuma: a REST API, checks from several locations, PostgreSQL, SSO, and an importer that brings | 99 | +8 |
| [HomeLab Monitor](../r/sikamikanikobg~homelab-monitor.md) | Self-hosted homelab dashboard in one container — GPU, local-AI VRAM, Docker, systemd, energy costs. Read-only MCP server | 255 | +3 |
| [kube-prometheus-stack](../r/prometheus-community~helm-charts.md) | Prometheus community Helm charts | 6,256 | +3 |
| [iotaudit](https://github.com/emirmrkaljevic/iotaudit) | One command to audit your own smart-home devices: who they phone home to, plaintext vs TLS, open ports, A-F grade and a  | 19 | +2 |
| [EnvMap](https://github.com/ammar-hassoun/envmap) | Self-hosted DevOps control plane with an open-source PAM: Kubernetes, GitOps, certificates, pipelines, hypervisors and r | 10 | +1 |
| [favicons](../r/peleda-app~favicons.md) | Free, privacy-first favicon & logo API: any site's icon as a clean, sandboxed SVG with light/dark theme colours. One Rus | 195 | +1 |
| [argus-scout](https://github.com/smk762/argus-scout) | Homelab intelligence for the Argus suite: reads your telemetry, reasons about it, and reports back with briefings and re | 0 | +0 |
| [gatus-sidecar](https://github.com/home-operations/gatus-sidecar) | Generate Gatus endpoint configs from Kubernetes HTTPRoute, Ingress, and Service resources | 94 | +0 |
| [homelab-doctor](https://github.com/alessio1999xx-debug/homelab-doctor-lite) | Read-only homelab health check: stale images, exposed ports, expiring certs, silent cron, disk. Stdlib, MIT. | 1 | +0 |
| [Homepad](https://github.com/finish06/homepad) | Self-hosted homelab dashboard for the whole household: per-person favorites, live service health, OIDC login, installabl | 3 | +0 |
| [kromgo](../r/home-operations~kromgo.md) | Build badges and graphs from PromQL and share them in your READMEs | 166 | +0 |
| [Nightbell](https://github.com/riveerxd/nightbell) | Android uptime monitoring with no server and no account. Checks run on your phone; an outage arrives as a full-screen pa | 82 | +0 |
| [SiteWatcher](https://github.com/NikKurkov/sitewatcher) | Makes sure that everything is fine with your site. | 6 | +0 |
| [Smoking Pi](https://github.com/estcarisimo/smoking-pi) | Latency monitoring on Raspberry Pi using SmokePing, Grafana, InfluxDB | 7 |  |
| [unlisted](https://github.com/kd-011/unlisted) | Finds what your homelab exposes that you never wrote down. Diffs a registry against cloudflared, Caddy, nginx, Docker an | 1 | +0 |

[Back to top](#awesome-homelab)

## 08 Identity

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Pocket ID](../r/pocket-id~pocket-id.md) | The most user-friendly OpenID Connect Certified™ and OAuth 2.0 provider that lets users sign in to your applications wit | 11,254 | +169 |

[Back to top](#awesome-homelab)

## 09 Automation

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [flate](../r/home-operations~flate.md) | Inflate, validate, and diff Flux resources ⇄ | 168 | +4 |
| [shuntman](https://github.com/shuntman/shuntman) | Self-hosted GitHub Actions runners for several private repositories of a personal account, on Macs and Linux machines yo | 7 | +2 |
| [konflate](https://github.com/home-operations/konflate) | A read-only pull request review tool for Flux using Flate for rendering. | 83 | +1 |
| [home-operations/renovate-presets](https://github.com/home-operations/renovate-presets) | Community project for shared Renovate configuration | 37 | +0 |

[Back to top](#awesome-homelab)

## 10 Apps

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Vaultwarden](../r/dani-garcia~vaultwarden.md) | Unofficial Bitwarden compatible server written in Rust, formerly known as bitwarden_rs | 73,324 | +463 |
| [Paperless-ngx](../r/paperless-ngx~paperless-ngx.md) | A community-supported open-source document management system: scan, index and archive all your documents | 49,738 | +287 |

[Back to top](#awesome-homelab)

## Community

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [awesome-scalability](../r/binhnguyennus~awesome-scalability.md) | The Patterns of Scalable, Reliable, and Performant Large-Scale Systems | 76,808 | +194 |
| [awesome-sysadmin](../r/awesome-foss~awesome-sysadmin.md) | A curated list of amazingly awesome open-source sysadmin resources. | 36,026 | +42 |
| [awesome-sre](https://github.com/dastergon/awesome-sre) | A curated list of Site Reliability and Production Engineering resources. | 13,839 | +7 |
| [awesome-tf](../r/shuaibiyy~awesome-tf.md) | Curated list of resources on HashiCorp's Terraform and OpenTofu | 6,695 | +4 |
| [awesome-proxmox-ve](../r/corsinvest~awesome-proxmox-ve.md) | A collection of awesome Proxmox VE documentation, tools, api, blogs, site | 1,189 | +2 |
| [awesome-gitops](https://github.com/weaveworks/awesome-gitops) | A curated list for awesome GitOps resources | 1,735 | +0 |

[Back to top](#awesome-homelab)

## No Kubernetes? GitOps works for Docker Compose too

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [doco-cd](../r/kimdre~doco-cd.md) | Docker Compose Continuous Deployment | 2,196 | +317 |
| [Komodo](../r/moghtech~komodo.md) | 🦎 a tool to build and deploy software on many servers 🦎 | 13,326 | +67 |
| [MOTSELL Compose Check](https://github.com/motsell/compose-check) | Offline Docker Compose migration preflight: review or compare configurations. Node.js CLI, browser tool and manual VS Co | 0 | +0 |

[Back to top](#awesome-homelab)

## Real Repos

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [khuedoan/homelab](../r/khuedoan~homelab.md) | Fully automated self-hosting platform, from empty disks to running services with a single command | 9,793 | +19 |
| [JamesTurland/JimsGarage](../r/jamesturland~jimsgarage.md) | Homelab Goodies | 4,738 | +5 |
| [TechHutTV/homelab](../r/techhuttv~homelab.md) | Homelab stacks, templates, and more fun resources!  | 3,285 | +5 |
| [EmergentMind/nix-config](../r/emergentmind~nix-config.md) | A continually evolving multi-user, multi-host NixOS configuration. | 668 | +3 |
| [onedr0p/home-ops](../r/onedr0p~home-ops.md) | Wife approved HomeOps driven by Kubernetes and GitOps using Flux | 2,950 | +3 |
| [ryan4yin/nix-config](../r/ryan4yin~nix-config.md) | ❄️ My nix config for both desktops(NixOS+macOS) and homelab servers(NixOS). | 2,147 | +3 |
| [billimek/k8s-gitops](../r/billimek~k8s-gitops.md) | GitOps principles to define kubernetes cluster state via code | 786 | +2 |
| [bjw-s-labs/home-ops](../r/bjw-s-labs~home-ops.md) | My home or for-home infrastructure written as code, adhering to GitOps practices. Mirror of https://git.bjw-s.dev/bjw-s/ | 875 | +1 |
| [buroa/home-ops](../r/buroa~home-ops.md) | Husband-approved homelab deployed with Talos Linux; managed with Flux, Renovate, and GitHub Actions 🤖 | 402 | +1 |
| [christianlempa/homelab](../r/christianlempa~homelab.md) | This is my entire homelab documentation files. Here you'll find notes, setups, and configurations for infrastructure, ap | 2,155 | +1 |
| [ironicbadger/infra](../r/ironicbadger~infra.md) | 99.7% less leaked credentials | 849 | +1 |
| [theepicsaxguy/homelab](../r/theepicsaxguy~homelab.md) | Proxmox · Talos · OpenTofu · Argo CD | 271 | +1 |
| [xunholy/k8s-gitops](../r/xunholy~k8s-gitops.md) | Kubernetes cluster powered by GitOps with FluxCD- Unified source of truth, automated workflows, declarative infrastructu | 643 | +1 |
| [bradfitz/homelab](https://github.com/bradfitz/homelab) | Brad's homelab setup | 2,053 | +0 |
| [catdevsecops/home-automated-infrastructure](https://github.com/catdevsecops/home-automated-infrastructure) | Infra as Code of Home Automation | 3 | +0 |
| [dwoitzik/homelab-infrastructure](https://github.com/dwoitzik/homelab-infrastructure) | Infrastructure as Code (IaC) for a multi-node hybrid homelab featuring Proxmox, MikroTik, and Azure integration. | 4 | +0 |
| [joryirving/home-ops](../r/joryirving~home-ops.md) | Wife tolerated HomeOps driven by Kubernetes, and Gitops via Flux. | 235 | +0 |
| [Mafyuh/iac](../r/mafyuh~iac.md) | GitOps-driven Infrastructure as Code for my homelab | 961 | +0 |
| [szinn/k8s-homelab](../r/szinn~k8s-homelab.md) | My home operations repository using k8s/gitops | 318 | +0 |
| [toboshii/home-ops](../r/toboshii~home-ops.md) | My home Kubernetes cluster managed by GitOps (Flux), deployed on Talos Linux. | 398 | +0 |
| [vitaliiich/homelab](https://github.com/vitaliiich/homelab) | Infrastructure-as-documentation for my homelab: networking, virtualization, DNS, containers, alerting. | 2 | +0 |
| [zimmertr/TJs-Kubernetes-Service](../r/zimmertr~tjs-kubernetes-service.md) | Provision highly available, production-ready Kubernetes clusters on Proxmox VE with Terraform and Talos | 558 | +0 |

[Back to top](#awesome-homelab)

## Start Here

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Kubernetes the Hard Way](https://github.com/kelseyhightower/kubernetes-the-hard-way) | Bootstrap Kubernetes the hard way. No scripts. | 51,055 | +32 |
| [Ansible for DevOps](https://github.com/geerlingguy/ansible-for-devops) | Ansible for DevOps examples. | 9,973 | +4 |

[Back to top](#awesome-homelab)

---
*Updated: 2026-12-26 | [View live site ↗](https://patrickclery.com/awesomer/l/homelab/)*
