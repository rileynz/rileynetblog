---
title: "Which end of an AS path do I read first?"
description: "Two routes to the same prefix, three private AS numbers and a reason to look at local preference before counting hops."
date: 2026-12-17
tags: [BGP, networking, RileyNet]
---

RileyNet has its own autonomous system number, AS136137. I've been experimenting with BGP on MikroTik RouterOS and VyOS. One question I find useful when looking at a route is "Who told me about this, and who started the announcement?"

## A small example

I've made up two routes for the documentation prefix `192.0.2.0/24`. I'm using private AS numbers so I can leave the real network out of it.

| Route | AS path | Local preference |
| --- | --- | ---: |
| A | 64512 64514 | 100 |
| B | 64513 64512 64514 | 150 |

In this simple external BGP example I read from the left to find the neighbour. Route A came straight from AS64512. Route B came from AS64513, which heard it from AS64512. Both paths end at AS64514, the origin in this example.

## Which would I pick?

If I counted AS numbers, I'd choose A. But I've given B a higher local preference. With both routes eligible and everything else equal, that preference wins before path length comes into it.

If both preferences are 100, the router prefers the shorter path through AS64512. Neither entry tells me how long a packet takes to get there. I'd have to measure that separately.

## Further reading

[How I read a route table](https://docs.rileynet.stream/bgp/) covers the fields I check. For the details, see [the BGP decision process in RFC 4271](https://www.rfc-editor.org/rfc/rfc4271#section-9.1).
