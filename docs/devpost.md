## My agent almost paid the wrong hotel

I asked Stay Steward, my demo travel agent, to book a stay. It picked the nicer-looking hotel and was ready to pay. I had built that hotel to fail.

## Why that happens

An agent can only read what a site says about itself. The page can look perfect while the money goes to someone else and nothing comes back after payment. Cognizant AI Lab wrote on 2026-11-19 that an agent economy needs ways to establish trust between parties that may have no prior relationship. FactGate is one such check.

## What FactGate does

Before your agent links to a site or pays it, FactGate checks three facts:

- 🟢 **Does it answer the way it says?** FactGate calls the site and compares.
- 🆔 **Is the payee really the site?** The wallet it asks you to pay must match its on-chain identity (ERC-8004).
- 📦 **Did past buyers get what they paid for?** FactGate reads paid-test records from vet402 and scores from trusted validators.

Plain code turns those facts into ALLOW, CAUTION or BLOCK, and the worst fact wins. Anything FactGate cannot check keeps the answer at CAUTION or below, never ALLOW. The AI explains the result but has no way to change it.

The nicer hotel, Glossy Stay, failed all three checks: its payee was not its registered wallet, its paid answer was empty, and a trusted validator scored it below 70. FactGate said BLOCK. The plain one, Verified Stay, passed, and the agent booked it as VS-0001. In the video I press each button so every consent card is visible. Stay Steward's page code runs the same gate with no model and no key.

Other listed tools check a site's files or scan prompts. FactGate checks that the payee matches its on-chain identity and whether paid calls came back.

## Use it on your own site

Any site on the challenge's open runtime can add FactGate in three lines (`factgate-gate.mjs`). Stay Steward, the demo travel site, uses it and never loads a stay that FactGate blocked. It works on a real seller too. On 2026-11-07 vet402 paid agent402.tools, a paid weather API, 0.001 USDC on Base and got the forecast back (one paid test, one delivery, tx https://basescan.org/tx/0xe2bbe97b9633478b37f9d875554b54e6d30df6b7001e1d6fd9595b08d4a2d171). On 2026-11-22 FactGate gave it ALLOW from that record.

---

**How it is built:** four agents in a Neuro SAN network that runs in the browser on the challenge's open runtime, with no server code. The default model router is Otari, and visitors can bring their own key. The verdict comes from plain code (`site/js/gate.mjs`). FactGate has 195 tests (2026-12-06: 188 pass, 7 skip, 0 fail). Spec 6-1 to 6-7: README table https://github.com/kzmttkc/factgate#spec-section-6-stage-1-passfail

**Disclosure:** vet402 and the Delivery Court validator are my earlier services, read as external data. FactGate is new for this challenge (first commit 2026-11-22). The demo stays are fictional, and no money moves on them. I wrote the code with help from AI coding assistants. The idea, the design decisions and the voice in the video are mine.
