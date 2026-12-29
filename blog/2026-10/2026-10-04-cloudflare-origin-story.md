---
schema: 1
id: 2026-10-04-cloudflare-origin-story
title: "Cloudflare origin story: Project Honey Pot to a global network that runs code"
kind: blog
topic: Product Strategy
derived_from: convo/2026-10/2026-10-04-cloudflare-origin-story.md
captured: "2026-12-04T07:10:00Z"
source_sha256: 13a5fbc7cbe6a67a1cfd3b7511102229065a60815b412457aa75e9e6877a57d0
---

# Cloudflare's free tier is a sensor grid; its every-service-everywhere design is also its blast radius

**Questions**
- Where did Cloudflare come from?
- Why does Cloudflare give so much away free?
- Why do its outages go global?
- Which pivots and incidents shaped it?

**Pitch:** Cloudflare began as a way to act on Project Honey Pot's spammer data by sitting inline; one shared network that learns from every customer at once also shares their fate in every outage.

**Context:** Cloudflare started in 2010 as a free proxy in front of websites and became a global network for security and computing. This conversation tells its story and its biggest outages.

**Caveat:** The story was told from memory, without web lookups.

## Exec summary
- **CEO:** The free plan buys threat data, ISP peering leverage, QA at scale and upsell; free traffic built the network enterprises then paid for.
- **PM:** A small site changes two nameserver records in ~5 minutes and gets CDN, DDoS protection and (from 2014) free TLS that used to need a five-figure contract.
- **Architect:** Anycast with every service on every server, products as stages in one pipeline (DNS → TLS → DDoS/WAF/bot → cache → Workers → origin), config everywhere in seconds.

## Concepts
- **Project Honey Pot:** Prince and Holloway's 2004 crowdsourced database of spam harvesters; it could watch but not act.
- **Orange cloud:** the per-record proxy toggle made possible by taking over the whole DNS zone.
- **Anycast:** one IP announced from every PoP, so attacks dilute across the whole pool.
- **Shared fate:** every customer runs on the same servers and config, so one bug is a global outage.
- **Pingora / FL2:** Cloudflare's Rust rewrites of the proxy, replacing nginx + Lua.

## Explain it to a senior engineer
Cloudflare is a programmable load balancer the whole internet shares, ~330 cities, with your config as one
tenant row. Any server in any PoP handles any request, which absorbs attacks (Spamhaus, ~300 Gbps) and makes
shipping a product a code deploy. The failure mode is the same property: global config rollout. A
backtracking WAF regex pegged every CPU for ~27 min (2019); a doubled bot-management file made the Rust proxy
panic on `unwrap` for ~3 hours (Nov 2025); Cloudbleed leaked memory across tenants (2017).

## Aha
- Cloudflare's free tier isn't charity: it's a sensor grid, ISP bargaining chip and test bed.
- What makes Cloudflare cheap and fast (every service on every server, config everywhere in seconds) is what turns bugs into global outages: shared fate.
- Cloudflare's network learns from all customers at once: bad behavior on site A lowers an IP's reputation on site B seconds later.
- Cloudflare was born when Project Honey Pot could only watch bad actors; acting meant sitting inline.

## Learnings
- Cloudflare's onboarding trick was taking over the whole DNS zone, so proxying toggled per record (the orange cloud); five-minute self-serve made free possible.
- Cloudflare outages teach: config needs staged rollout; generated config is untrusted input; Rust removes memory bugs, not logic panics.
- Cloudflare chose V8 isolates over containers for Workers: thousands of tenants per process and sub-ms cold starts, at the price of JS/Wasm only.
- Cloudflare pivoted SMB→enterprise, proxy→compute (Workers 2017), websites→employees (Zero Trust), pipe→AI-crawl gatekeeper.
- Cloudflare's 2010 timing came from cheap commodity servers (software-only security), settlement-free peering (cheap bandwidth) and small sites starting to get DDoSed.
- Prince's Daily Stormer note: no infrastructure CEO should hold that power on a whim.
- Cloudflare's UGNazi breach showed SMS/voicemail account recovery isn't 2FA.
