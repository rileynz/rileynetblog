---
title: "What's in my homelab (December 2026)"
description: "A tour of the RileyNet homelab: servers, switching, routing, a firewall, wireless links and storage, and what each piece is for."
date: 2026-12-16
tags: ["homelab", "hardware", "Proxmox", "MikroTik", "Arista"]
---

My lab is built around a Dynamix 42U open-frame rack. It's a working inventory rather than a perfect audit, and not everything is switched on at once.

## Compute

The main server is a Dell PowerEdge R730 with two Xeon E5-2640 v3 CPUs, 96 GB of RAM and a GTX 1070 Ti that I pass through to a virtual machine for local AI experiments with Ollama. It runs Proxmox VE. An IBM System x3200 M4 also runs Proxmox for virtual machines.

## Switching and routing

The core is an Arista DCS-7050TX-72Q-R with 72 × 10GbE RJ45 ports and 6 × 40GbE QSFP+ ports. Routing is mostly MikroTik: two RB5009s named RileyNet-RTR-1 and RileyNet-RTR-2 that I use for redundancy and VRRP experiments. There's also a Palo Alto PA-440 firewall for learning security policy and segmentation.

## What's next

Some fibre optics and a FLEXOPTIX FLEXBOX are on the way, and I'd like to bring in shared storage. The [full inventory](/lab/) shows what's installed, owned, incoming and planned.
