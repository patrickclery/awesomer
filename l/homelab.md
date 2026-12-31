# Awesome Homelab

> Your homelab, as a Git repository: free tools, real configs, and guides for self-hosting with GitOps.

[Home](../README.md) | [Live site ↗](https://patrickclery.com/awesomer/l/homelab/) | [Source ↗](https://github.com/Minh141120/awesome-homelab)

## Top 10 Trending

| # | Repo | Stars | 7d | 30d | 90d |
|---|------|-------|----|-----|-----|
| 1 | [Paperless-ngx](../r/paperless-ngx~paperless-ngx.md) | 50,155 | +522 | +1,326 | +3,925 |
| 2 | [NetBird](../r/netbirdio~netbird.md) | 32,444 | +391 | +1,032 | +2,759 |
| 3 | [Vaultwarden](../r/dani-garcia~vaultwarden.md) | 73,607 | +387 | +1,696 | +5,200 |
| 4 | [Uptime Kuma](../r/louislam~uptime-kuma.md) | 96,124 | +237 | +1,091 | +4,073 |
| 5 | [Pocket ID](../r/pocket-id~pocket-id.md) | 11,399 | +201 | +863 | +2,087 |
| 6 | [awesome-scalability](../r/binhnguyennus~awesome-scalability.md) | 76,944 | +187 | +825 | +2,471 |
| 7 | [Corvus](../r/corvus-gateway~corvus.md) | 565 | +178 | +508 |  |
| 8 | [AdGuard Home](../r/adguardteam~adguardhome.md) | 39,687 | +161 | +738 | +2,521 |
| 9 | [age](../r/filosottile~age.md) | 25,187 | +131 | +637 | +1,404 |
| 10 | [MyXterm](../r/adramelech~myxterm.md) | 476 | +101 | +473 |  |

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
| [geerlingguy/mini-rack](../r/geerlingguy~mini-rack.md) | Miniature rack builds, for portable or compact Homelabs. | 4,192 | +10 |
| [geerlingguy/sbc-reviews](../r/geerlingguy~sbc-reviews.md) | Jeff Geerling's SBC review data - Raspberry Pi, Radxa, Orange Pi, etc. | 1,025 | +3 |
| [ST1600FM0013 528-byte sector notes](https://github.com/nks-hub/st1600fm0013-528b-sectors) | Notes and tools for running IBM-branded Seagate SAS SSDs locked to 528-byte sectors on Linux: reformat guide, sd-driver  | 0 | +0 |

[Back to top](#awesome-homelab)

## 01 Infrastructure

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [MyXterm](../r/adramelech~myxterm.md) | Free, open-source SSH client and connection manager for macOS, Windows and Linux: SSH, SFTP, FTP, S3, RDP (also through  | 476 | +101 |
| [community-scripts/ProxmoxVE](../r/community-scripts~proxmoxve.md) | Proxmox VE Helper-Scripts (Community Edition)  | 30,474 | +57 |
| [bpg/terraform-provider-proxmox](../r/bpg~terraform-provider-proxmox.md) | Terraform / OpenTofu Provider for Proxmox VE | 2,371 | +7 |
| [VirtoMir](https://github.com/onurbaydas/VirtoMir) | A Detailed Control Deck for Virtual Environments - modern, deep, web UI for KVM/QEMU/libvirt | 34 | +5 |
| [Ansible](../r/ansible-collections~community.general.md) | Ansible Community General Collection | 1,100 | +3 |
| [Clamshell](https://github.com/vidde7/clamshell) | Turn your Windows 11 laptop into a lid-closed home server with one switch. Native desktop app, web dashboard, and option | 3 | +2 |
| [ChristianLempa/boilerplates](../r/christianlempa~boilerplates.md) | Create reusable templates and turn them into configurable workloads for homelabs and self-hosted infrastructure. Free an | 8,032 | +1 |
| [Spug](../r/openspug~spug.md) | Spug is a lightweight agent-free automatic operation and maintenance platform designed for small and medium-sized enterp | 11,144 | +1 |
| [lae/ansible-role-proxmox](../r/lae~ansible-role-proxmox.md) | IaC for Proxmox VE clusters. | 698 | +0 |
| [ShellLeap](https://github.com/shareefsakk2/shellleap) | Free, open-source SSH and SFTP client for Linux, Windows and Mac, with saved hosts, an encrypted vault, jump hosts and p | 9 | +0 |
| [vz](https://github.com/rayanparsa/vz) | Network labs on your Mac from one YAML file: real VMs, switches and cables on Apple's Virtualization framework and vmnet | 9 | +0 |
| [ZeroLog Migrate](https://github.com/ZerologCH/zerolog-migrate) | VMware-to-Proxmox VE migration planner (client-side WebAssembly, no uploads) and local Rust runner for cold and warm mig | 1 | +0 |
| [Telmate/terraform-provider-proxmox](../r/telmate~terraform-provider-proxmox.md) | Terraform provider plugin for proxmox | 2,968 | -1 |

[Back to top](#awesome-homelab)

## 02 Bootstrap

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [kind](../r/kubernetes-sigs~kind.md) | Kubernetes IN Docker - local clusters for testing Kubernetes | 15,722 | +13 |
| [tuppr](../r/home-operations~tuppr.md) | Kubernetes controller to upgrade Talos and Kubernetes | 387 | +4 |
| [onedr0p/cluster-template](../r/onedr0p~cluster-template.md) | A template for deploying a Talos Kubernetes cluster including Flux for GitOps | 2,855 | +3 |
| [topf](../r/postfinance~topf.md) | Talos orchestrator by PostFinance | 256 | +3 |
| [siderolabs/terraform-provider-talos](../r/siderolabs~terraform-provider-talos.md) | Generate and apply Talos machine configs from OpenTofu. | 300 | +1 |
| [talstomize](https://github.com/mirceanton/talstomize) | Like kustomize, but for Talos! | 43 | +0 |
| [timothystewart6/k3s-ansible](../r/timothystewart6~k3s-ansible.md) | The easiest way to bootstrap a self-hosted High Availability Kubernetes cluster.  A fully automated HA k3s etcd install  | 3,042 | -2 |

[Back to top](#awesome-homelab)

## 03 GitOps

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Reloader](../r/stakater~reloader.md) | A Kubernetes controller to watch changes in ConfigMap and Secrets and do rolling upgrades on Pods with their associated  | 10,667 | +12 |
| [home-operations/containers](../r/home-operations~containers.md) | Community project for building application containers | 453 | +2 |

[Back to top](#awesome-homelab)

## 04 Secrets

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [age](../r/filosottile~age.md) | A simple, modern and secure encryption tool (and Go library) with small explicit keys, no config options, and UNIX-style | 25,187 | +131 |
| [SOPS](../r/getsops~sops.md) | Simple and flexible tool for managing secrets | 24,199 | +61 |

[Back to top](#awesome-homelab)

## 05 Network

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [NetBird](../r/netbirdio~netbird.md) | NetBird securely connects people, machines and AI agents across any network with one identity-based Zero Trust platform. | 32,444 | +391 |
| [Corvus](../r/corvus-gateway~corvus.md) | Corvus AWPG: open-source, self-hosted reverse proxy with a built-in WAF. Free SSL, attack blocking, automatic bans, rate | 565 | +178 |
| [AdGuard Home](../r/adguardteam~adguardhome.md) | Network-wide ads & trackers blocking DNS server | 39,687 | +161 |
| [Pangolin](../r/fosrl~pangolin.md) | Open-source reverse proxy and VPN replacement built on WireGuard®. Identity-aware, zero-trust access to private apps, se | 24,477 | +99 |
| [tailmux](../r/growlyx~tailmux.md) | Stay on multiple Tailscale tailnets at once! | 568 | +15 |
| [rfrp](https://github.com/HuChengSheng/rfrp) | rfrp — A high-performance, frp-compatible reverse proxy written in Rust. | 9 | +5 |
| [external-dns](../r/kubernetes-sigs~external-dns.md) | Configure external DNS servers dynamically from Kubernetes resources | 9,194 | +1 |
| [Zorven](https://github.com/tkodcumpeg4/zorven) | Self-hosted, open-source ngrok and Cloudflare Tunnel alternative with a web dashboard, visitor login, WAF, TCP/UDP tunne | 13 | +1 |

[Back to top](#awesome-homelab)

## 06 Storage

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [s3-orchestrator](https://github.com/afreidah/s3-orchestrator) | Storage orchestration layer presenting many S3/blob providers as a single S3 endpoint, keeping a configurable number of  | 99 | +5 |
| [OpenEBS](../r/openebs~openebs.md) | A popular & widely deployed Open Source Container Native Storage platform for Stateful Persistent Applications on Kubern | 9,870 | +4 |
| [kopiur](../r/home-operations~kopiur.md) | A Kopia-native Kubernetes backup operator written in Rust | 165 | +3 |
| [Piraeus Operator](../r/piraeusdatastore~piraeus-operator.md) | The Piraeus Operator manages LINSTOR clusters in Kubernetes. | 577 | +2 |
| [DockNest](https://github.com/DahanItamar/DockNest) | Self-hosted Docker backup and restore with a visual server map. Encrypted backups to SFTP, S3, Google Drive, OneDrive, D | 85 | +0 |

[Back to top](#awesome-homelab)

## 07 Observability

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Uptime Kuma](../r/louislam~uptime-kuma.md) | A fancy self-hosted monitoring tool | 96,124 | +237 |
| [VictoriaMetrics](../r/victoriametrics~victoriametrics.md) | VictoriaMetrics: fast, cost-effective monitoring solution and time series database | 18,455 | +44 |
| [SolidPing](../r/fclairamb~solidping.md) | The next step after Uptime Kuma: a REST API, checks from several locations, PostgreSQL, SSO, and an importer that brings | 107 | +11 |
| [HomeLab Monitor](../r/sikamikanikobg~homelab-monitor.md) | Self-hosted homelab dashboard in one container — GPU, local-AI VRAM, Docker, systemd, energy costs. Read-only MCP server | 259 | +6 |
| [favicons](../r/peleda-app~favicons.md) | Free, privacy-first favicon & logo API: any site's icon as a clean, sandboxed SVG with light/dark theme colours. One Rus | 199 | +3 |
| [EnvMap](https://github.com/ammar-hassoun/envmap) | Self-hosted DevOps control plane with an open-source PAM: Kubernetes, GitOps, certificates, pipelines, hypervisors and r | 11 | +1 |
| [iotaudit](https://github.com/emirmrkaljevic/iotaudit) | One command to audit your own smart-home devices: who they phone home to, plaintext vs TLS, open ports, A-F grade and a  | 20 | +1 |
| [kromgo](../r/home-operations~kromgo.md) | Build badges and graphs from PromQL and share them in your READMEs | 167 | +1 |
| [SiteWatcher](https://github.com/NikKurkov/sitewatcher) | Makes sure that everything is fine with your site. | 7 | +1 |
| [argus-scout](https://github.com/smk762/argus-scout) | Homelab intelligence for the Argus suite: reads your telemetry, reasons about it, and reports back with briefings and re | 0 | +0 |
| [gatus-sidecar](https://github.com/home-operations/gatus-sidecar) | Generate Gatus endpoint configs from Kubernetes HTTPRoute, Ingress, and Service resources | 94 | +0 |
| [homelab-doctor](https://github.com/alessio1999xx-debug/homelab-doctor-lite) | Read-only homelab health check: stale images, exposed ports, expiring certs, silent cron, disk. Stdlib, MIT. | 1 | +0 |
| [Homepad](https://github.com/finish06/homepad) | Self-hosted homelab dashboard for the whole household: per-person favorites, live service health, OIDC login, installabl | 3 | +0 |
| [Nightbell](https://github.com/riveerxd/nightbell) | Android uptime monitoring with no server and no account. Checks run on your phone; an outage arrives as a full-screen pa | 82 | +0 |
| [Smoking Pi](https://github.com/estcarisimo/smoking-pi) | Latency monitoring on Raspberry Pi using SmokePing, Grafana, InfluxDB | 7 | +0 |
| [unlisted](https://github.com/kd-011/unlisted) | Finds what your homelab exposes that you never wrote down. Diffs a registry against cloudflared, Caddy, nginx, Docker an | 1 | +0 |
| [kube-prometheus-stack](../r/prometheus-community~helm-charts.md) | Prometheus community Helm charts | 6,255 | -1 |

[Back to top](#awesome-homelab)

## 08 Identity

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Pocket ID](../r/pocket-id~pocket-id.md) | The most user-friendly OpenID Connect Certified™ and OAuth 2.0 provider that lets users sign in to your applications wit | 11,399 | +201 |

[Back to top](#awesome-homelab)

## 09 Automation

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [flate](../r/home-operations~flate.md) | Inflate, validate, and diff Flux resources ⇄ | 170 | +3 |
| [shuntman](https://github.com/shuntman/shuntman) | Self-hosted GitHub Actions runners for several private repositories of a personal account, on Macs and Linux machines yo | 9 | +2 |
| [konflate](https://github.com/home-operations/konflate) | A read-only pull request review tool for Flux using Flate for rendering. | 84 | +1 |
| [home-operations/renovate-presets](https://github.com/home-operations/renovate-presets) | Community project for shared Renovate configuration | 37 | +0 |

[Back to top](#awesome-homelab)

## 10 Apps

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Paperless-ngx](../r/paperless-ngx~paperless-ngx.md) | A community-supported open-source document management system: scan, index and archive all your documents | 50,155 | +522 |
| [Vaultwarden](../r/dani-garcia~vaultwarden.md) | Unofficial Bitwarden compatible server written in Rust, formerly known as bitwarden_rs | 73,607 | +387 |

[Back to top](#awesome-homelab)

## Community

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [awesome-scalability](../r/binhnguyennus~awesome-scalability.md) | The Patterns of Scalable, Reliable, and Performant Large-Scale Systems | 76,944 | +187 |
| [awesome-sysadmin](../r/awesome-foss~awesome-sysadmin.md) | A curated list of amazingly awesome open-source sysadmin resources. | 36,085 | +72 |
| [awesome-sre](https://github.com/dastergon/awesome-sre) | A curated list of Site Reliability and Production Engineering resources. | 13,854 | +19 |
| [awesome-proxmox-ve](../r/corsinvest~awesome-proxmox-ve.md) | A collection of awesome Proxmox VE documentation, tools, api, blogs, site | 1,191 | +3 |
| [awesome-tf](../r/shuaibiyy~awesome-tf.md) | Curated list of resources on HashiCorp's Terraform and OpenTofu | 6,697 | +2 |
| [awesome-gitops](https://github.com/weaveworks/awesome-gitops) | A curated list for awesome GitOps resources | 1,736 | +1 |

[Back to top](#awesome-homelab)

## No Kubernetes? GitOps works for Docker Compose too

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Komodo](../r/moghtech~komodo.md) | 🦎 a tool to build and deploy software on many servers 🦎 | 13,365 | +66 |
| [doco-cd](../r/kimdre~doco-cd.md) | Docker Compose Continuous Deployment | 2,224 | +42 |
| [MOTSELL Compose Check](https://github.com/motsell/compose-check) | Offline Docker Compose migration preflight: review or compare configurations. Node.js CLI, browser tool and manual VS Co | 0 | +0 |

[Back to top](#awesome-homelab)

## Real Repos

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [khuedoan/homelab](../r/khuedoan~homelab.md) | Fully automated self-hosting platform, from empty disks to running services with a single command | 9,801 | +20 |
| [TechHutTV/homelab](../r/techhuttv~homelab.md) | Homelab stacks, templates, and more fun resources!  | 3,291 | +9 |
| [JamesTurland/JimsGarage](../r/jamesturland~jimsgarage.md) | Homelab Goodies | 4,743 | +7 |
| [ryan4yin/nix-config](../r/ryan4yin~nix-config.md) | ❄️ My nix config for both desktops(NixOS+macOS) and homelab servers(NixOS). | 2,149 | +4 |
| [onedr0p/home-ops](../r/onedr0p~home-ops.md) | Wife approved HomeOps driven by Kubernetes and GitOps using Flux | 2,952 | +3 |
| [ironicbadger/infra](../r/ironicbadger~infra.md) | 99.7% less leaked credentials | 850 | +2 |
| [billimek/k8s-gitops](../r/billimek~k8s-gitops.md) | GitOps principles to define kubernetes cluster state via code | 787 | +1 |
| [bradfitz/homelab](https://github.com/bradfitz/homelab) | Brad's homelab setup | 2,054 | +1 |
| [christianlempa/homelab](../r/christianlempa~homelab.md) | This is my entire homelab documentation files. Here you'll find notes, setups, and configurations for infrastructure, ap | 2,156 | +1 |
| [EmergentMind/nix-config](../r/emergentmind~nix-config.md) | A continually evolving multi-user, multi-host NixOS configuration. | 669 | +1 |
| [theepicsaxguy/homelab](../r/theepicsaxguy~homelab.md) | Proxmox · Talos · OpenTofu · Argo CD | 271 | +1 |
| [bjw-s-labs/home-ops](../r/bjw-s-labs~home-ops.md) | My home or for-home infrastructure written as code, adhering to GitOps practices. Mirror of https://git.bjw-s.dev/bjw-s/ | 875 | +0 |
| [buroa/home-ops](../r/buroa~home-ops.md) | Husband-approved homelab deployed with Talos Linux; managed with Flux, Renovate, and GitHub Actions 🤖 | 402 | +0 |
| [catdevsecops/home-automated-infrastructure](https://github.com/catdevsecops/home-automated-infrastructure) | Infra as Code of Home Automation | 3 | +0 |
| [dwoitzik/homelab-infrastructure](https://github.com/dwoitzik/homelab-infrastructure) | Infrastructure as Code (IaC) for a multi-node hybrid homelab featuring Proxmox, MikroTik, and Azure integration. | 4 | +0 |
| [joryirving/home-ops](../r/joryirving~home-ops.md) | Wife tolerated HomeOps driven by Kubernetes, and Gitops via Flux. | 235 | +0 |
| [Mafyuh/iac](../r/mafyuh~iac.md) | GitOps-driven Infrastructure as Code for my homelab | 961 | +0 |
| [szinn/k8s-homelab](../r/szinn~k8s-homelab.md) | My home operations repository using k8s/gitops | 318 | +0 |
| [toboshii/home-ops](../r/toboshii~home-ops.md) | My home Kubernetes cluster managed by GitOps (Flux), deployed on Talos Linux. | 398 | +0 |
| [vitaliiich/homelab](https://github.com/vitaliiich/homelab) | Infrastructure-as-documentation for my homelab: networking, virtualization, DNS, containers, alerting. | 2 | +0 |
| [xunholy/k8s-gitops](../r/xunholy~k8s-gitops.md) | Kubernetes cluster powered by GitOps with FluxCD- Unified source of truth, automated workflows, declarative infrastructu | 643 | +0 |
| [zimmertr/TJs-Kubernetes-Service](../r/zimmertr~tjs-kubernetes-service.md) | Provision highly available, production-ready Kubernetes clusters on Proxmox VE with Terraform and Talos | 558 | +0 |

[Back to top](#awesome-homelab)

## Start Here

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Kubernetes the Hard Way](https://github.com/kelseyhightower/kubernetes-the-hard-way) | Bootstrap Kubernetes the hard way. No scripts. | 51,079 | +29 |
| [Ansible for DevOps](https://github.com/geerlingguy/ansible-for-devops) | Ansible for DevOps examples. | 9,971 | -2 |

[Back to top](#awesome-homelab)

---
*Updated: 2026-12-31 | [View live site ↗](https://patrickclery.com/awesomer/l/homelab/)*
