---
schema: 1
id: 2026-10-04-cloudflare-origin-story
title: "Cloudflare origin story: Project Honey Pot to a global network that runs code"
kind: distilled
derived_from: convo/2026-10/2026-10-04-cloudflare-origin-story.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
source_sha256: 13a5fbc7cbe6a67a1cfd3b7511102229065a60815b412457aa75e9e6877a57d0
---

### 1 · **user:**

cloudflare

[t1]

### 2 · **assistant:**

**Cloudflare: a reverse-proxy network in front of websites that grew into a global "connectivity cloud."** Founded 2009, launched Sept 2010, by Matthew Prince, Michelle Zatlyn and Lee Holloway. (Written from memory, without web lookups.)

**The insight:** every customer's traffic passes through one network, so the network learns from all of them at once. The free tier isn't charity; it's a sensor grid, a bargaining chip with ISPs and a test bed.

**Before → after**
| Before | After |
|---|---|
| CDN and DDoS protection meant Akamai or Prolexic, a contract and five figures a month | Change two nameserver records in ~5 minutes, free plan included |
| Hardware appliances sized for the attack you could afford | Anycast spreads an attack across every PoP |
| HTTPS cost money; most small sites were plain HTTP | Universal SSL (2014): free TLS for every customer overnight |
| Edge logic was VCL or a vendor ticket | Workers (2017): your JS/Wasm in V8 isolates in every PoP |
| Each site learned about attackers alone | Bad behavior on site A lowers an IP's reputation on site B seconds later |

**Catalyst.** In 2004 Prince and Holloway built Project Honey Pot, a crowdsourced database of spam harvesters. It could only watch, not act. At Harvard Business School in 2009, Prince and Zatlyn asked the obvious question: if you know the bad actors, why not stop them? Doing that meant sitting inline, and inline products were enterprise-only.

**Why then.** Cheap commodity servers made security software-only; settlement-free peering made bandwidth cheap for a network with lots of traffic; small sites were starting to get DDoSed.

**v0.1.** Launched at TechCrunch Disrupt, Sept 27, 2010, on nginx and a handful of PoPs. The trick: you moved your *whole DNS zone*, so proxying could be toggled per record with the orange cloud. That toggle was the product. LulzSec using it in 2011 made it famous overnight.

**Mental model: a programmable load balancer the whole internet shares**, ~330 cities, with your config as one tenant row. Any server in any PoP handles any request; products are stages in one pipeline (DNS → TLS → DDoS/WAF/bot → cache → Workers → origin); config reaches every PoP in seconds. The price: shared fate and a global blast radius.

**Key decisions**
| Chose | Over | Because |
|---|---|---|
| Taking over nameservers | CNAME onboarding | Five-minute self-serve sign-up made the free tier possible |
| Anycast, every service on every server | Specialized scrubbing and cache tiers | Attacks dilute across one pool; cost is global blast radius |
| Software on commodity servers | Hardware appliances | New products ship as code |
| A large free plan | Enterprise-only sales | Threat data, ISP peering leverage, QA at scale, upsell |
| V8 isolates for Workers | Containers or VMs | Thousands of tenants per process, sub-ms cold starts; JS/Wasm only |

[t2]

### 3 · **user:**

more

[t3]

### 4 · **assistant:**

**Timeline**
| When | What |
|---|---|
| 2004 | Project Honey Pot starts |
| 2009 | Business plan at HBS; ~$2M Series A |
| Sept 2010 | Launch at TechCrunch Disrupt |
| Sept 2014 | Universal SSL; Project Galileo |
| Sept 2017 | Workers announced; unmetered DDoS mitigation |
| Apr 2018 | 1.1.1.1 resolver |
| Sept 2019 | IPO as NET |
| 2020–2025 | Zero Trust, Workers AI, AI crawlers blocked by default plus pay-per-crawl |

Lee Holloway wrote most of the early system and left around 2015 with frontotemporal dementia.

**Pivots**
1. **SMB → enterprise (~2013–16):** free traffic built the network; enterprises paid for the same edge.
2. **Proxy → compute (2017):** Workers made it "a computer next to every user"; KV, R2 and D1 grew from that.
3. **Protect websites → protect employees (2020):** the same network faces inward as a VPN replacement.
4. **Neutral pipe → gatekeeper of AI crawling (2023–25).**

The proxy itself was rewritten twice: nginx + Lua, then Pingora and FL2 in Rust.

**Regret: content moderation.** On dropping the Daily Stormer, Prince wrote: *"I woke up this morning in a bad mood and decided to kick them off the Internet."* The point was that no infrastructure CEO should have that power on a whim. It came back with 8chan and Kiwi Farms.

**Incidents**
| Incident | What happened | Lesson |
|---|---|---|
| Spamhaus DDoS (2013) | ~300 Gbps of DNS amplification | Anycast absorbed record scale |
| UGNazi breach (2012) | Voicemail social engineering led to a customer's email | SMS/voicemail recovery isn't 2FA |
| Cloudbleed (2017) | Parser buffer over-read leaked memory across tenants into responses | Origin of the push to Rust |
| WAF regex outage (2019) | A backtracking regex deployed globally pegged every CPU for ~27 min | Even config needs staged rollout |
| Bot-management file (Nov 2025) | A doubled config file made the Rust proxy panic on `unwrap`; ~3 hours down | Generated config is untrusted input; Rust removes memory bugs, not logic panics |

**The common thread:** what makes Cloudflare cheap and fast (every service on every server, changes everywhere in seconds) is what turns bugs into global outages. Every major outage has been shared fate.

[t4]

<!-- golden:questions -->
## Think on it

Cloudflare started in 2010 as a free proxy in front of websites and became a global network for security and computing. This conversation tells its story and its biggest outages.

- If you already know who the spammers are, why not block them before they reach a site? [t2]
- Why would a security company give its product away free? [t2]
- Why ask customers to hand over their whole DNS instead of one record? [t2]
- Why run every service on every server, and what does that do to an attack? [t2]
- How did a website shield grow into running code and replacing company VPNs? [t3–t4]
- Should one infrastructure CEO decide which websites stay online? [t4]
- Why does the design that makes Cloudflare fast also turn one bug into a global outage? [t4]
