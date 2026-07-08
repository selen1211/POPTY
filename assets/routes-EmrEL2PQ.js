import { i as e, n as t, r as n, t as r } from "./index-CZiWfO3a.js";
var i = e(n()),
  a = `/assets/robinhood-char-CFsCa_sf.png`,
  o = t(),
  s = `0xComingSoon`,
  c = `0xf2128ea369a5b7752ce6260fe929eb5b03d7b034`,
  l = `0xb6B467de3Eb377197a7cB63440A012a9b319cbd9`,
  u = `0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73`,
  d = `https://dexscreener.com/robinhood/${c}`,
  f = `https://dexscreener.com/robinhood/${c}?embed=1&theme=light&trades=0&info=0`,
  p = `https://fun.noxa.fi/robinhood/token/${s}`,
  m = `https://app.uniswap.org/swap?chain=robinhood&inputCurrency=${s}&outputCurrency=NATIVE`,
  h = `https://app.uniswap.org/swap?chain=robinhood&inputCurrency=NATIVE&outputCurrency=${s}`,
  g = `https://x.com/poptyegoat`,
  _ = `https://t.me/poptypedev`,
  v = `https://robinhoodchain.blockscout.com`,
  y = `${v}/address/${l}`,
  b = `${v}/token/${s}`,
  x = `https://rpc.mainnet.chain.robinhood.com`,
  S = 4663,
  C = `https://api.dexscreener.com/latest/dex/pairs/robinhood/${c}`;
function w({ text: e, label: t }) {
  let [n, r] = (0, i.useState)(!1);
  return (0, o.jsx)(`button`, {
    onClick: () => {
      navigator.clipboard.writeText(e), r(!0), setTimeout(() => r(!1), 1400);
    },
    className: `brutal-btn brutal-btn-hover px-4 py-2 text-sm`,
    children: n ? `COPIED ✓` : t ?? `COPY`,
  });
}
function T() {
  let e = [
    `$GOAT`,
    `POPTYE THE GOAT`,
    `FAIR LAUNCH`,
    `100% COMMUNITY`,
    `FEES → DEV`,
    `ROBINHOOD CHAIN`,
  ];
  return (0, o.jsx)(`div`, {
    className: `border-y-[3px] border-ink bg-goat overflow-hidden`,
    children: (0, o.jsx)(`div`, {
      className: `flex whitespace-nowrap animate-marquee py-3 font-display text-2xl md:text-3xl`,
      children: [...e, ...e, ...e, ...e].map((e, t) =>
        (0, o.jsxs)(
          `span`,
          {
            className: `mx-8 inline-flex items-center gap-8`,
            children: [
              e,
              ` `,
              (0, o.jsx)(`span`, { className: `text-accent`, children: `★` }),
            ],
          },
          t
        )
      ),
    }),
  });
}
function E(e, t = 2) {
  return isFinite(e)
    ? e >= 1e6
      ? (e / 1e6).toFixed(t) + `M`
      : e >= 1e3
      ? (e / 1e3).toFixed(t) + `K`
      : e.toLocaleString(void 0, { maximumFractionDigits: t })
    : `—`;
}
function D() {
  let [e, t] = (0, i.useState)(null),
    [n, r] = (0, i.useState)(!0),
    [a, c] = (0, i.useState)(null);
  (0, i.useEffect)(() => {
    let e = !1;
    async function n() {
      try {
        r(!0);
        let [n, i, a, o] = await Promise.all([
            fetch(`${v}/api/v2/addresses/${l}`),
            fetch(`${v}/api/v2/addresses/${l}/counters`),
            fetch(`${v}/api/v2/addresses/${l}/token-balances`),
            fetch(C),
          ]),
          d = await n.json(),
          f = await i.json(),
          p = await a.json(),
          m = await o.json(),
          h = Array.isArray(m?.pairs) ? m.pairs[0] : null,
          g = h ? Number(h.priceUsd ?? 0) : 0,
          _ = h?.priceChange?.h24 == null ? null : Number(h.priceChange.h24),
          y = h?.volume?.h24 == null ? null : Number(h.volume.h24),
          b = h?.liquidity?.usd == null ? null : Number(h.liquidity.usd),
          x = Number(d.coin_balance ?? 0) / 0xde0b6b3a7640000,
          S = Number(d.exchange_rate ?? 0),
          w = (e) =>
            Array.isArray(p)
              ? p.find(
                  (t) =>
                    (t.token?.address_hash ?? ``).toLowerCase() ===
                    e.toLowerCase()
                )
              : null,
          T = w(s),
          E = w(u),
          D =
            x +
            (E ? Number(E.value) / 10 ** Number(E.token?.decimals ?? 18) : 0),
          O = T ? Number(T.value) / 10 ** Number(T.token?.decimals ?? 18) : 0,
          k = T?.token?.holders_count ? Number(T.token.holders_count) : null;
        if (e) return;
        t({
          ethBalance: D,
          ethUsd: S,
          usdValue: D * S,
          transfers: Number(f.token_transfers_count ?? 0),
          goatBalance: O,
          holders: k,
          goatPriceUsd: g,
          goatUsdValue: O * g,
          priceChange24h: _,
          volume24h: y,
          liquidityUsd: b,
        }),
          c(null);
      } catch {
        e ||
          c(
            `Couldn't reach the explorer. Showing on-chain stats might be delayed.`
          );
      } finally {
        e || r(!1);
      }
    }
    n();
    let i = setInterval(n, 3e4);
    return () => {
      (e = !0), clearInterval(i);
    };
  }, []);
  let d = [
    {
      label: `ETH in Dev Wallet`,
      value: e ? `${E(e.ethBalance, 2)} ETH` : `—`,
      sub: e ? `≈ $${E(e.usdValue, 2)}` : ``,
    },
    {
      label: `GOAT Held by Dev`,
      value: e ? E(e.goatBalance, 2) : `—`,
      sub: e ? `≈ $${E(e.goatUsdValue, 2)} USD` : `$GOAT`,
    },
    {
      label: `Fee Transfers → Dev`,
      value: e ? E(e.transfers, 0) : `—`,
      sub: `on-chain`,
    },
    {
      label: `Total Holders`,
      value: e?.holders == null ? `—` : E(e.holders, 0),
      sub: `$GOAT`,
    },
  ];
  return (0, o.jsxs)(`div`, {
    children: [
      (0, o.jsxs)(`div`, {
        className: `grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 sm:flex sm:flex-wrap sm:justify-between`,
        children: [
          (0, o.jsxs)(`div`, {
            className: `min-w-0`,
            children: [
              (0, o.jsx)(`span`, {
                className: `rh-chip`,
                children: `● Live from Blockscout`,
              }),
              (0, o.jsx)(`h2`, {
                className: `mt-3 font-display text-4xl md:text-5xl`,
                children: `Donation Tracker`,
              }),
              (0, o.jsx)(`p`, {
                className: `mt-2 max-w-2xl`,
                children: `Every trade sends fees straight to poptye's wallet. Watch it grow in real time.`,
              }),
            ],
          }),
          (0, o.jsxs)(`div`, {
            className: `flex shrink-0 items-center gap-2 text-xs font-bold`,
            children: [
              (0, o.jsx)(`span`, {
                className: `h-2 w-2 rounded-full ${
                  n ? `bg-accent animate-pulse` : `bg-emerald-500`
                }`,
              }),
              n ? `SYNCING…` : `LIVE`,
            ],
          }),
        ],
      }),
      (0, o.jsx)(`div`, {
        className: `mt-6 brutal-card p-6 bg-rh/20`,
        children: (0, o.jsxs)(`div`, {
          className: `grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-4 items-center`,
          children: [
            (0, o.jsxs)(`div`, {
              className: `min-w-0`,
              children: [
                (0, o.jsx)(`div`, {
                  className: `text-xs uppercase font-bold tracking-widest text-muted-foreground`,
                  children: `Total Donated Value (ETH + GOAT)`,
                }),
                (0, o.jsxs)(`div`, {
                  className: `mt-1 font-display text-4xl md:text-6xl break-all`,
                  children: [`$`, e ? E(e.usdValue + e.goatUsdValue, 2) : `—`],
                }),
                (0, o.jsx)(`div`, {
                  className: `mt-1 text-sm`,
                  children: e
                    ? `${E(e.ethBalance, 2)} ETH + ${E(e.goatBalance, 0)} GOAT`
                    : `loading…`,
                }),
              ],
            }),
            (0, o.jsxs)(`div`, {
              className: `brutal-card bg-background p-4 shrink-0 min-w-0`,
              children: [
                (0, o.jsx)(`div`, {
                  className: `text-[10px] uppercase font-bold tracking-widest text-muted-foreground`,
                  children: `$GOAT Price`,
                }),
                (0, o.jsxs)(`div`, {
                  className: `mt-1 font-mono text-lg break-all`,
                  children: [
                    `$`,
                    e?.goatPriceUsd ? e.goatPriceUsd.toPrecision(4) : `—`,
                  ],
                }),
                e?.priceChange24h != null &&
                  (0, o.jsxs)(`div`, {
                    className: `mt-1 text-xs font-bold ${
                      e.priceChange24h >= 0
                        ? `text-[color:var(--rh)]`
                        : `text-accent`
                    }`,
                    children: [
                      e.priceChange24h >= 0 ? `▲` : `▼`,
                      ` `,
                      e.priceChange24h.toFixed(2),
                      `% 24h`,
                    ],
                  }),
              ],
            }),
          ],
        }),
      }),
      (0, o.jsx)(`div`, {
        className: `mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5`,
        children: d.map((e) =>
          (0, o.jsxs)(
            `div`,
            {
              className: `brutal-card p-4 sm:p-6 min-w-0`,
              children: [
                (0, o.jsx)(`div`, {
                  className: `text-[10px] sm:text-xs uppercase font-bold tracking-widest text-muted-foreground`,
                  children: e.label,
                }),
                (0, o.jsx)(`div`, {
                  className: `mt-2 font-display text-2xl sm:text-3xl md:text-4xl break-all`,
                  children: e.value,
                }),
                e.sub &&
                  (0, o.jsx)(`div`, {
                    className: `mt-1 text-xs sm:text-sm break-all`,
                    children: e.sub,
                  }),
              ],
            },
            e.label
          )
        ),
      }),
      a &&
        (0, o.jsx)(`p`, {
          className: `mt-4 text-sm text-accent font-bold`,
          children: a,
        }),
      (0, o.jsxs)(`div`, {
        className: `mt-6 flex flex-wrap gap-3`,
        children: [
          (0, o.jsx)(`a`, {
            href: y,
            target: `_blank`,
            rel: `noreferrer`,
            className: `brutal-btn-rh brutal-btn-hover px-5 py-3`,
            children: `View Wallet on Blockscout ↗`,
          }),
          (0, o.jsx)(`a`, {
            href: b,
            target: `_blank`,
            rel: `noreferrer`,
            className: `brutal-btn brutal-btn-hover px-5 py-3 bg-background`,
            children: `View Token ↗`,
          }),
        ],
      }),
    ],
  });
}
function O() {
  return (0, o.jsxs)(`div`, {
    children: [
      (0, o.jsxs)(`div`, {
        className: `flex items-end justify-between flex-wrap gap-3`,
        children: [
          (0, o.jsxs)(`div`, {
            children: [
              (0, o.jsx)(`span`, {
                className: `inline-block brutal-card px-3 py-1 text-xs font-bold uppercase tracking-widest`,
                children: `Live Chart · DexScreener`,
              }),
              (0, o.jsx)(`h2`, {
                className: `mt-3 font-display text-4xl md:text-5xl`,
                children: `$GOAT Price`,
              }),
            ],
          }),
          (0, o.jsxs)(`div`, {
            className: `flex flex-wrap gap-3`,
            children: [
              (0, o.jsx)(`a`, {
                href: h,
                target: `_blank`,
                rel: `noreferrer`,
                className: `brutal-btn brutal-btn-hover px-5 py-3`,
                children: `Buy on Uniswap ↗`,
              }),
              (0, o.jsx)(`a`, {
                href: d,
                target: `_blank`,
                rel: `noreferrer`,
                className: `brutal-btn brutal-btn-hover px-5 py-3 bg-background`,
                children: `Open on DexScreener ↗`,
              }),
            ],
          }),
        ],
      }),
      (0, o.jsx)(`div`, {
        className: `mt-6 brutal-card p-2 bg-background overflow-hidden`,
        children: (0, o.jsx)(`div`, {
          className: `relative w-full`,
          style: { paddingBottom: `62%` },
          children: (0, o.jsx)(`iframe`, {
            src: f,
            title: `POPTYE THE GOAT live chart`,
            className: `absolute inset-0 h-full w-full rounded-md border-[3px] border-ink`,
            allow: `clipboard-write`,
          }),
        }),
      }),
    ],
  });
}
function k() {
  return (0, o.jsxs)(`div`, {
    className: `min-h-screen text-ink`,
    children: [
      (0, o.jsx)(`header`, {
        className: `sticky top-0 z-40 border-b-[3px] border-ink bg-background backdrop-blur`,
        children: (0, o.jsxs)(`div`, {
          className: `mx-auto max-w-7xl px-4 py-3 flex items-center justify-between gap-3`,
          children: [
            (0, o.jsxs)(`a`, {
              href: `#top`,
              className: `flex min-w-0 items-center gap-2 sm:gap-3`,
              children: [
                (0, o.jsx)(`img`, {
                  src: r,
                  alt: `GOAT logo`,
                  className: `h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-md border-[3px] border-ink shadow-[3px_3px_0_0_var(--ink)]`,
                }),
                (0, o.jsx)(`span`, {
                  className: `truncate font-display text-lg sm:text-xl md:text-2xl`,
                  children: `POPTYE · $GOAT`,
                }),
                (0, o.jsx)(`span`, {
                  className: `hidden sm:inline-block brutal-card bg-rh/30 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest`,
                  children: `Robinhood Chain`,
                }),
              ],
            }),
            (0, o.jsxs)(`nav`, {
              className: `hidden md:flex items-center gap-6 text-sm font-bold uppercase tracking-wide`,
              children: [
                (0, o.jsx)(`a`, {
                  href: `#about`,
                  className: `hover:text-rh`,
                  children: `About`,
                }),
                (0, o.jsx)(`a`, {
                  href: `#chart`,
                  className: `hover:text-rh`,
                  children: `Chart`,
                }),
                (0, o.jsx)(`a`, {
                  href: `#donations`,
                  className: `hover:text-rh`,
                  children: `Donations`,
                }),
                (0, o.jsx)(`a`, {
                  href: `#tokenomics`,
                  className: `hover:text-rh`,
                  children: `Tokenomics`,
                }),
                (0, o.jsx)(`a`, {
                  href: `#how`,
                  className: `hover:text-rh`,
                  children: `How to Buy`,
                }),
              ],
            }),
            (0, o.jsx)(`a`, {
              href: h,
              target: `_blank`,
              rel: `noreferrer`,
              className: `brutal-btn-rh brutal-btn-hover shrink-0 px-4 sm:px-6 py-2 sm:py-2.5 text-sm`,
              children: `BUY ↗`,
            }),
          ],
        }),
      }),
      (0, o.jsx)(`section`, {
        id: `top`,
        className: `relative overflow-hidden`,
        children: (0, o.jsxs)(`div`, {
          className: `mx-auto max-w-7xl px-4 py-8 sm:py-16 md:py-24 grid md:grid-cols-2 gap-6 sm:gap-10 items-center`,
          children: [
            (0, o.jsxs)(`div`, {
              className: `min-w-0 order-2 md:order-1`,
              children: [
                (0, o.jsx)(`span`, {
                  className: `rh-chip mb-6`,
                  children: `🐐 100% Fair Launch · Robinhood Chain`,
                }),
                (0, o.jsxs)(`h1`, {
                  className: `font-display text-4xl sm:text-6xl md:text-7xl leading-[0.9]`,
                  children: [
                    `POPTYE `,
                    (0, o.jsx)(`br`, {}),
                    (0, o.jsx)(`span`, {
                      className: `inline-block bg-goat px-3 border-[3px] border-ink rounded-xl -rotate-1 shadow-[6px_6px_0_0_var(--ink)]`,
                      children: `THE GOAT`,
                    }),
                  ],
                }),
                (0, o.jsxs)(`p`, {
                  className: `mt-6 text-base sm:text-lg md:text-xl max-w-xl`,
                  children: [
                    `A community-driven meme token celebrating one of the most influential builders and marketers on Robinhood Chain. `,
                    (0, o.jsx)(`b`, { children: `100% of trading fees` }),
                    ` go straight to `,
                    (0, o.jsx)(`b`, { children: `@poptyedev` }),
                    `'s donation wallet — every trade is a thank-you.`,
                  ],
                }),
                (0, o.jsxs)(`div`, {
                  className: `mt-8 flex flex-wrap gap-3`,
                  children: [
                    (0, o.jsx)(`a`, {
                      href: h,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `brutal-btn-rh brutal-btn-hover px-6 py-3`,
                      children: `BUY $GOAT on Uniswap ↗`,
                    }),
                    (0, o.jsx)(`a`, {
                      href: _,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `brutal-btn brutal-btn-hover px-6 py-3 bg-background`,
                      children: `Telegram`,
                    }),
                  ],
                }),
                (0, o.jsxs)(`div`, {
                  className: `mt-10 brutal-card p-4 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3`,
                  children: [
                    (0, o.jsx)(`span`, {
                      className: `font-bold text-sm shrink-0`,
                      children: `CA:`,
                    }),
                    (0, o.jsx)(`code`, {
                      className: `font-mono text-xs sm:text-sm break-all min-w-0`,
                      children: s,
                    }),
                    (0, o.jsx)(`span`, {
                      className: `shrink-0`,
                      children: (0, o.jsx)(w, { text: s }),
                    }),
                  ],
                }),
              ],
            }),
            (0, o.jsxs)(`div`, {
              className: `relative order-1 md:order-2 mx-auto w-full max-w-[260px] sm:max-w-[420px] aspect-square`,
              children: [
                (0, o.jsx)(`div`, {
                  className: `absolute inset-6 rounded-full bg-goat blur-3xl opacity-70 -z-10`,
                }),
                (0, o.jsx)(`div`, {
                  className: `absolute inset-12 rounded-full bg-rh blur-3xl opacity-40 -z-10`,
                }),
                (0, o.jsx)(`div`, {
                  className: `animate-spin-slow absolute inset-0 pointer-events-none`,
                  children: (0, o.jsxs)(`svg`, {
                    viewBox: `0 0 400 400`,
                    className: `h-full w-full`,
                    children: [
                      (0, o.jsx)(`defs`, {
                        children: (0, o.jsx)(`path`, {
                          id: `circle`,
                          d: `M 200,200 m -170,0 a 170,170 0 1,1 340,0 a 170,170 0 1,1 -340,0`,
                        }),
                      }),
                      (0, o.jsx)(`text`, {
                        fill: `var(--ink)`,
                        fontSize: `22`,
                        fontWeight: `900`,
                        fontFamily: `Bungee, Impact, sans-serif`,
                        children: (0, o.jsx)(`textPath`, {
                          href: `#circle`,
                          children: `★ POPTYE THE GOAT ★ $GOAT ★ FAIR LAUNCH ★ ROBINHOOD CHAIN ★ POPTYE THE GOAT ★ $GOAT ★`,
                        }),
                      }),
                    ],
                  }),
                }),
                (0, o.jsx)(`img`, {
                  src: r,
                  alt: `POPTYE THE GOAT`,
                  className: `absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 w-[62%] rounded-full border-[6px] border-ink shadow-[12px_12px_0_0_var(--ink)] animate-bob`,
                }),
              ],
            }),
          ],
        }),
      }),
      (0, o.jsx)(T, {}),
      (0, o.jsx)(`section`, {
        id: `chart`,
        className: `mx-auto max-w-7xl px-4 py-20`,
        children: (0, o.jsx)(O, {}),
      }),
      (0, o.jsx)(`section`, {
        id: `donations`,
        className: `border-y-[3px] border-ink bg-goat/40`,
        children: (0, o.jsx)(`div`, {
          className: `mx-auto max-w-7xl px-4 py-20`,
          children: (0, o.jsx)(D, {}),
        }),
      }),
      (0, o.jsxs)(`section`, {
        id: `about`,
        className: `relative mx-auto max-w-7xl px-4 py-20`,
        children: [
          (0, o.jsx)(`img`, {
            src: a,
            alt: ``,
            "aria-hidden": `true`,
            loading: `lazy`,
            className: `pointer-events-none hidden md:block absolute -top-4 right-2 w-40 lg:w-52 rotate-6 drop-shadow-[6px_6px_0_var(--ink)] animate-bob`,
          }),
          (0, o.jsx)(`h2`, {
            className: `font-display text-4xl md:text-5xl`,
            children: `About Poptye the Goat`,
          }),
          (0, o.jsxs)(`div`, {
            className: `mt-6 grid md:grid-cols-3 gap-6`,
            children: [
              (0, o.jsxs)(`div`, {
                className: `brutal-card p-6 md:col-span-2 bg-goat`,
                children: [
                  (0, o.jsx)(`p`, {
                    className: `text-lg`,
                    children: `Poptye the Goat is a community-driven meme token created to celebrate one of the most influential builders and marketers on the Robinhood Chain.`,
                  }),
                  (0, o.jsxs)(`p`, {
                    className: `mt-4`,
                    children: [
                      (0, o.jsx)(`b`, { children: `@poptyedev` }),
                      ` has played a major role in growing the ecosystem — helping launch projects, supporting builders, and creating opportunities that have benefited countless community members. After he shared his donation wallet on `,
                      (0, o.jsx)(`b`, { children: `July 1st` }),
                      `, the community came together to create a token dedicated to supporting him.`,
                    ],
                  }),
                  (0, o.jsxs)(`p`, {
                    className: `mt-4`,
                    children: [
                      `Unlike other coins, `,
                      (0, o.jsx)(`b`, { children: `100% of the trading fees` }),
                      ` are automatically routed to Poptye's donation wallet — turning every trade into a contribution. No treasury, no team cut. Just direct support for the builder who has helped shape the ecosystem.`,
                    ],
                  }),
                  (0, o.jsx)(`p`, {
                    className: `mt-4 font-bold`,
                    children: `Built by the community. Powered by the community. Dedicated to @poptyedev. 🐐`,
                  }),
                ],
              }),
              (0, o.jsxs)(`div`, {
                className: `grid gap-6`,
                children: [
                  (0, o.jsxs)(`div`, {
                    className: `brutal-card p-6`,
                    children: [
                      (0, o.jsx)(`div`, {
                        className: `text-4xl`,
                        children: `🐐`,
                      }),
                      (0, o.jsx)(`h3`, {
                        className: `font-display text-2xl mt-3`,
                        children: `Community-Led`,
                      }),
                      (0, o.jsx)(`p`, {
                        className: `mt-2 text-muted-foreground`,
                        children: `Zero team allocation. Zero presale. 100% fair launched.`,
                      }),
                    ],
                  }),
                  (0, o.jsxs)(`div`, {
                    className: `brutal-card p-6`,
                    children: [
                      (0, o.jsx)(`div`, {
                        className: `text-4xl`,
                        children: `💛`,
                      }),
                      (0, o.jsx)(`h3`, {
                        className: `font-display text-2xl mt-3`,
                        children: `Fees → Dev`,
                      }),
                      (0, o.jsx)(`p`, {
                        className: `mt-2 text-muted-foreground`,
                        children: `Every trade routes fees straight to poptye's wallet.`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, o.jsxs)(`section`, {
        id: `tokenomics`,
        className: `relative border-y-[3px] border-ink bg-goat/40 overflow-hidden`,
        children: [
          (0, o.jsx)(`img`, {
            src: a,
            alt: ``,
            "aria-hidden": `true`,
            loading: `lazy`,
            className: `pointer-events-none hidden lg:block absolute -bottom-6 -left-8 w-56 -rotate-12 opacity-90 drop-shadow-[6px_6px_0_var(--ink)]`,
          }),
          (0, o.jsxs)(`div`, {
            className: `relative mx-auto max-w-7xl px-4 py-20`,
            children: [
              (0, o.jsx)(`h2`, {
                className: `font-display text-4xl md:text-5xl`,
                children: `The Tokenomics`,
              }),
              (0, o.jsx)(`p`, {
                className: `mt-3 max-w-2xl text-lg`,
                children: `Simple. Honest. Meme.`,
              }),
              (0, o.jsx)(`div`, {
                className: `mt-10 grid sm:grid-cols-2 md:grid-cols-5 gap-5`,
                children: [
                  { k: `1B`, v: `Total Supply` },
                  { k: `100%`, v: `Fair Launch` },
                  { k: `0%`, v: `Team / Presale` },
                  { k: `100%`, v: `Fees → Dev Wallet` },
                  { k: `GOAT`, v: `Ticker` },
                ].map((e) =>
                  (0, o.jsxs)(
                    `div`,
                    {
                      className: `brutal-card bg-background p-6`,
                      children: [
                        (0, o.jsx)(`div`, {
                          className: `font-display text-4xl md:text-5xl`,
                          children: e.k,
                        }),
                        (0, o.jsx)(`div`, {
                          className: `mt-2 font-bold uppercase tracking-wide text-sm`,
                          children: e.v,
                        }),
                      ],
                    },
                    e.v
                  )
                ),
              }),
              (0, o.jsxs)(`div`, {
                className: `mt-10 grid md:grid-cols-2 gap-5`,
                children: [
                  (0, o.jsxs)(`div`, {
                    className: `brutal-card p-6`,
                    children: [
                      (0, o.jsx)(`div`, {
                        className: `text-xs uppercase font-bold tracking-widest text-muted-foreground`,
                        children: `Contract Address`,
                      }),
                      (0, o.jsx)(`div`, {
                        className: `mt-2 font-mono text-sm break-all`,
                        children: s,
                      }),
                      (0, o.jsxs)(`div`, {
                        className: `mt-4 flex gap-3 flex-wrap`,
                        children: [
                          (0, o.jsx)(w, { text: s, label: `COPY CA` }),
                          (0, o.jsx)(`a`, {
                            href: b,
                            target: `_blank`,
                            rel: `noreferrer`,
                            className: `brutal-btn brutal-btn-hover px-4 py-2 text-sm bg-background`,
                            children: `Explorer ↗`,
                          }),
                          (0, o.jsx)(`a`, {
                            href: d,
                            target: `_blank`,
                            rel: `noreferrer`,
                            className: `brutal-btn brutal-btn-hover px-4 py-2 text-sm bg-background`,
                            children: `Chart ↗`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, o.jsxs)(`div`, {
                    className: `brutal-card p-6`,
                    children: [
                      (0, o.jsx)(`div`, {
                        className: `text-xs uppercase font-bold tracking-widest text-muted-foreground`,
                        children: `Dev Wallet (Donations)`,
                      }),
                      (0, o.jsx)(`div`, {
                        className: `mt-2 font-mono text-sm break-all`,
                        children: l,
                      }),
                      (0, o.jsxs)(`div`, {
                        className: `mt-4 flex gap-3 flex-wrap`,
                        children: [
                          (0, o.jsx)(w, { text: l, label: `COPY WALLET` }),
                          (0, o.jsx)(`a`, {
                            href: y,
                            target: `_blank`,
                            rel: `noreferrer`,
                            className: `brutal-btn brutal-btn-hover px-4 py-2 text-sm bg-background`,
                            children: `Explorer ↗`,
                          }),
                          (0, o.jsx)(`a`, {
                            href: g,
                            target: `_blank`,
                            rel: `noreferrer`,
                            className: `brutal-btn brutal-btn-hover px-4 py-2 text-sm bg-background`,
                            children: `@poptyedev ↗`,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, o.jsxs)(`section`, {
        id: `how`,
        className: `mx-auto max-w-7xl px-4 py-20`,
        children: [
          (0, o.jsx)(`h2`, {
            className: `font-display text-4xl md:text-5xl`,
            children: `How to buy $GOAT`,
          }),
          (0, o.jsx)(`div`, {
            className: `mt-10 grid md:grid-cols-4 gap-5`,
            children: [
              {
                n: `01`,
                t: `Add Robinhood Chain`,
                d: `Add the network to your EVM wallet: Chain ID 4663, currency ETH. RPC and explorer below.`,
              },
              {
                n: `02`,
                t: `Fund with ETH`,
                d: `Bridge or send ETH on Robinhood Chain to cover gas + the swap amount.`,
              },
              {
                n: `03`,
                t: `Open Uniswap`,
                d: `One-click the deeplink — chain and $GOAT are pre-selected.`,
              },
              {
                n: `04`,
                t: `Ape responsibly`,
                d: `Set slippage, confirm the swap, welcome to the herd. 🐐`,
              },
            ].map((e) =>
              (0, o.jsxs)(
                `div`,
                {
                  className: `brutal-card p-6 relative`,
                  children: [
                    (0, o.jsx)(`div`, {
                      className: `font-display text-5xl text-accent`,
                      children: e.n,
                    }),
                    (0, o.jsx)(`h3`, {
                      className: `mt-2 font-display text-xl`,
                      children: e.t,
                    }),
                    (0, o.jsx)(`p`, {
                      className: `mt-2 text-muted-foreground`,
                      children: e.d,
                    }),
                  ],
                },
                e.n
              )
            ),
          }),
          (0, o.jsxs)(`div`, {
            className: `mt-10 flex flex-wrap gap-3`,
            children: [
              (0, o.jsx)(`a`, {
                href: h,
                target: `_blank`,
                rel: `noreferrer`,
                className: `brutal-btn brutal-btn-hover px-6 py-3`,
                children: `Buy on Uniswap ↗`,
              }),
              (0, o.jsx)(`a`, {
                href: m,
                target: `_blank`,
                rel: `noreferrer`,
                className: `brutal-btn brutal-btn-hover px-6 py-3 bg-background`,
                children: `Sell on Uniswap ↗`,
              }),
              (0, o.jsx)(`a`, {
                href: d,
                target: `_blank`,
                rel: `noreferrer`,
                className: `brutal-btn brutal-btn-hover px-6 py-3 bg-background`,
                children: `DexScreener ↗`,
              }),
            ],
          }),
          (0, o.jsxs)(`div`, {
            className: `mt-12 brutal-card p-6 bg-goat`,
            children: [
              (0, o.jsxs)(`div`, {
                className: `flex items-center justify-between flex-wrap gap-3`,
                children: [
                  (0, o.jsx)(`h3`, {
                    className: `font-display text-2xl md:text-3xl`,
                    children: `Robinhood Chain — Network Info`,
                  }),
                  (0, o.jsx)(`button`, {
                    onClick: async () => {
                      let e = window.ethereum;
                      if (!e) {
                        window.open(x, `_blank`);
                        return;
                      }
                      try {
                        await e.request({
                          method: `wallet_addEthereumChain`,
                          params: [
                            {
                              chainId: `0x` + S.toString(16),
                              chainName: `Robinhood Chain`,
                              nativeCurrency: {
                                name: `Ether`,
                                symbol: `ETH`,
                                decimals: 18,
                              },
                              rpcUrls: [x],
                              blockExplorerUrls: [v],
                            },
                          ],
                        });
                      } catch {}
                    },
                    className: `brutal-btn brutal-btn-hover bg-background px-4 py-2 text-sm`,
                    children: `Add to Wallet`,
                  }),
                ],
              }),
              (0, o.jsxs)(`div`, {
                className: `mt-6 grid sm:grid-cols-2 gap-4`,
                children: [
                  (0, o.jsxs)(`div`, {
                    className: `brutal-card bg-background p-4`,
                    children: [
                      (0, o.jsx)(`div`, {
                        className: `text-xs uppercase font-bold tracking-widest text-muted-foreground`,
                        children: `Chain ID`,
                      }),
                      (0, o.jsx)(`div`, {
                        className: `mt-1 font-mono text-lg`,
                        children: S,
                      }),
                    ],
                  }),
                  (0, o.jsxs)(`div`, {
                    className: `brutal-card bg-background p-4`,
                    children: [
                      (0, o.jsx)(`div`, {
                        className: `text-xs uppercase font-bold tracking-widest text-muted-foreground`,
                        children: `Currency`,
                      }),
                      (0, o.jsx)(`div`, {
                        className: `mt-1 font-mono text-lg`,
                        children: `ETH`,
                      }),
                    ],
                  }),
                  (0, o.jsxs)(`div`, {
                    className: `brutal-card bg-background p-4 sm:col-span-2`,
                    children: [
                      (0, o.jsx)(`div`, {
                        className: `text-xs uppercase font-bold tracking-widest text-muted-foreground`,
                        children: `RPC`,
                      }),
                      (0, o.jsxs)(`div`, {
                        className: `mt-1 flex items-center gap-2 flex-wrap`,
                        children: [
                          (0, o.jsx)(`code`, {
                            className: `font-mono text-sm break-all flex-1`,
                            children: x,
                          }),
                          (0, o.jsx)(w, { text: x }),
                        ],
                      }),
                    ],
                  }),
                  (0, o.jsxs)(`div`, {
                    className: `brutal-card bg-background p-4 sm:col-span-2`,
                    children: [
                      (0, o.jsx)(`div`, {
                        className: `text-xs uppercase font-bold tracking-widest text-muted-foreground`,
                        children: `Explorer`,
                      }),
                      (0, o.jsxs)(`div`, {
                        className: `mt-1 flex items-center gap-2 flex-wrap`,
                        children: [
                          (0, o.jsx)(`a`, {
                            href: v,
                            target: `_blank`,
                            rel: `noreferrer`,
                            className: `font-mono text-sm break-all flex-1 hover:text-accent`,
                            children: v,
                          }),
                          (0, o.jsx)(w, { text: v }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, o.jsx)(`footer`, {
        className: `mx-auto max-w-7xl px-4 py-12`,
        children: (0, o.jsxs)(`div`, {
          className: `brutal-card p-8 bg-goat`,
          children: [
            (0, o.jsxs)(`div`, {
              className: `flex flex-col md:flex-row items-start md:items-center justify-between gap-6`,
              children: [
                (0, o.jsxs)(`div`, {
                  className: `flex items-center gap-4`,
                  children: [
                    (0, o.jsx)(`img`, {
                      src: r,
                      alt: ``,
                      className: `h-14 w-14 rounded-full border-[3px] border-ink`,
                    }),
                    (0, o.jsxs)(`div`, {
                      children: [
                        (0, o.jsx)(`div`, {
                          className: `font-display text-2xl`,
                          children: `POPTYE THE GOAT`,
                        }),
                        (0, o.jsx)(`div`, {
                          className: `text-sm`,
                          children: `$GOAT · Robinhood Chain · Fair Launch`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, o.jsxs)(`div`, {
                  className: `flex flex-wrap gap-3`,
                  children: [
                    (0, o.jsx)(`a`, {
                      href: g,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `brutal-btn brutal-btn-hover bg-background px-4 py-2 text-sm`,
                      children: `X`,
                    }),
                    (0, o.jsx)(`a`, {
                      href: _,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `brutal-btn brutal-btn-hover bg-background px-4 py-2 text-sm`,
                      children: `Telegram`,
                    }),
                    (0, o.jsx)(`a`, {
                      href: d,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `brutal-btn brutal-btn-hover bg-background px-4 py-2 text-sm`,
                      children: `Chart`,
                    }),
                    (0, o.jsx)(`a`, {
                      href: h,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `brutal-btn brutal-btn-hover bg-background px-4 py-2 text-sm`,
                      children: `Uniswap`,
                    }),
                    (0, o.jsx)(`a`, {
                      href: y,
                      target: `_blank`,
                      rel: `noreferrer`,
                      className: `brutal-btn brutal-btn-hover bg-background px-4 py-2 text-sm`,
                      children: `Blockscout`,
                    }),
                  ],
                }),
              ],
            }),
            (0, o.jsx)(`p`, {
              className: `mt-8 text-xs`,
              children: `$GOAT is a memecoin with no intrinsic value or expectation of financial return. Nothing here is financial advice. DYOR. The herd is not responsible for your bags. 🐐`,
            }),
          ],
        }),
      }),
    ],
  });
}
export { k as component };
