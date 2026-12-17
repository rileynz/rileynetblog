---
title: "Counting the ports on my Arista 7050TX-72Q"
description: "I listed 72 copper ports in my first rack tour. Here's where that number comes from and what I can actually plug in."
date: 2026-12-17
tags: [Arista, hardware, networking]
---

I got the port count wrong in [my rack tour](/blog/whats-in-my-homelab/). I wrote that my Arista had 72 RJ45 sockets. Count them on the front panel and you'll run out at 48.

## Where the extra 24 come from

The [7050TX-72Q](/lab/arista-dcs-7050tx-72q-r/) has another six ports for QSFP+ modules. Each can carry a 40 gigabit link. With a supported breakout cable and the right port configuration, one of those ports can instead carry four separate 10 gigabit links.

| Port type | Physical sockets | Possible 10 GbE links |
| --- | ---: | ---: |
| RJ45 | 48 | 48 |
| QSFP+ in breakout mode | 6 | 24 |
| Total | 54 | 72 |

That's the 72. It counts the maximum number of 10 gigabit connections you can make if you split all six high-speed ports.

## Leaving room for uplinks

Say I wanted two 40 gigabit uplinks. That would leave four QSFP+ sockets for breakout. Four lots of four gives me 16 extra links, so I could have 64 at 10 gigabits alongside the two uplinks. I'd still have exactly 48 places to plug in an ordinary Ethernet patch lead.

That's a cabling example. I'd check the cable and port combination before buying anything.

[Arista's 7050TX specifications, page 6](https://www.arista.com/assets/data/pdf/Datasheets/7050TX-128_48_Datasheet.pdf#page=6) list the physical ports and the total 10 GbE capacity separately.
