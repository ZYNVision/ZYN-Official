import {l as e, n as t, r as n, u as r} from "./index-Cqcj0CWB.js";
var i = r(e(), 1)
  , a = e => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase()
  , o = (...e) => e.filter( (e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t).join(` `).trim()
  , s = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2,
    strokeLinecap: `round`,
    strokeLinejoin: `round`
}
  , c = (0,
i.forwardRef)( ({color: e=`currentColor`, size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: a=``, children: c, iconNode: l, ...u}, d) => (0,
i.createElement)(`svg`, {
    ref: d,
    ...s,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: o(`lucide`, a),
    ...u
}, [...l.map( ([e,t]) => (0,
i.createElement)(e, t)), ...Array.isArray(c) ? c : [c]]))
  , l = (e, t) => {
    let n = (0,
    i.forwardRef)( ({className: n, ...r}, s) => (0,
    i.createElement)(c, {
        ref: s,
        iconNode: t,
        className: o(`lucide-${a(e)}`, n),
        ...r
    }));
    return n.displayName = `${e}`,
    n
}
  , u = l(`Menu`, [[`line`, {
    x1: `4`,
    x2: `20`,
    y1: `12`,
    y2: `12`,
    key: `1e0a9i`
}], [`line`, {
    x1: `4`,
    x2: `20`,
    y1: `6`,
    y2: `6`,
    key: `1owob3`
}], [`line`, {
    x1: `4`,
    x2: `20`,
    y1: `18`,
    y2: `18`,
    key: `yk5zj1`
}]])
  , d = l(`X`, [[`path`, {
    d: `M18 6 6 18`,
    key: `1bl5f8`
}], [`path`, {
    d: `m6 6 12 12`,
    key: `d8bk6v`
}]])
  , f = n();
function p({className: e=`h-10 w-10`}) {
    let t = (0,
    i.useId)().replace(/[^a-zA-Z0-9]/g, ``)
      , n = `zyn-gold-${t}`
      , r = `zyn-glow-${t}`;
    return (0,
    f.jsxs)(`svg`, {
        viewBox: `0 0 64 64`,
        className: e,
        fill: `none`,
        "aria-hidden": `true`,
        children: [(0,
        f.jsxs)(`defs`, {
            children: [(0,
            f.jsxs)(`linearGradient`, {
                id: n,
                x1: `12`,
                y1: `6`,
                x2: `52`,
                y2: `58`,
                gradientUnits: `userSpaceOnUse`,
                children: [(0,
                f.jsx)(`stop`, {
                    stopColor: `#F9EDCE`
                }), (0,
                f.jsx)(`stop`, {
                    offset: `0.42`,
                    stopColor: `#EBCB8B`
                }), (0,
                f.jsx)(`stop`, {
                    offset: `0.72`,
                    stopColor: `#B08C42`
                }), (0,
                f.jsx)(`stop`, {
                    offset: `1`,
                    stopColor: `#F2DCA0`
                })]
            }), (0,
            f.jsxs)(`radialGradient`, {
                id: r,
                cx: `0.5`,
                cy: `0.5`,
                r: `0.5`,
                children: [(0,
                f.jsx)(`stop`, {
                    stopColor: `#EBCB8B`,
                    stopOpacity: `0.35`
                }), (0,
                f.jsx)(`stop`, {
                    offset: `1`,
                    stopColor: `#EBCB8B`,
                    stopOpacity: `0`
                })]
            })]
        }), (0,
        f.jsx)(`circle`, {
            cx: `32`,
            cy: `32`,
            r: `31`,
            fill: `url(#${r})`
        }), (0,
        f.jsx)(`path`, {
            d: `M20 17.5 L24.4 9.5 L29 14.2 L32 7 L35 14.2 L39.6 9.5 L44 17.5 Z`,
            fill: `url(#${n})`
        }), (0,
        f.jsx)(`path`, {
            d: `M15.5 24.5 H48.5 L15.5 44.5 H48.5`,
            stroke: `url(#${n})`,
            strokeWidth: `4.6`,
            strokeLinecap: `square`,
            strokeLinejoin: `miter`
        }), (0,
        f.jsx)(`path`, {
            d: `M23 53 H41`,
            stroke: `url(#${n})`,
            strokeWidth: `1.1`,
            opacity: `0.75`
        })]
    })
}
var m = [{
    label: `Home`,
    id: `top`
}, {
    label: `About`,
    id: `about`
}, {
    label: `Tokenomics`,
    id: `tokenomics`
}, {
    label: `Roadmap`,
    id: `roadmap`
}, {
    label: `Whitepaper`,
    id: `whitepaper`
}, {
    label: `Transparency`,
    id: `transparency`
}];
function h({home: e=!0}) {
    let[n,r] = (0,
    i.useState)(!1)
      , a = t => e ? `#${t}` : `/#${t}`;
    return (0,
    f.jsxs)(f.Fragment, {
        children: [(0,
        f.jsx)(`header`, {
            className: `fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#080808]/80 backdrop-blur-xl`,
            children: (0,
            f.jsxs)(`div`, {
                className: `mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between px-5 sm:px-8`,
                children: [(0,
                f.jsxs)(`a`, {
                    href: e ? `#top` : `/`,
                    className: `flex items-center gap-3`,
                    children: [(0,
                    f.jsx)(p, {
                        className: `h-8 w-8`
                    }), (0,
                    f.jsx)(`span`, {
                        className: `font-heading text-[15px] font-bold uppercase tracking-[0.42em] text-foreground`,
                        children: `ZYN`
                    })]
                }), (0,
                f.jsx)(`nav`, {
                    className: `hidden items-center gap-7 lg:flex`,
                    children: m.map(e => (0,
                    f.jsx)(`a`, {
                        href: a(e.id),
                        className: `text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary`,
                        children: e.label
                    }, e.id))
                }), (0,
                f.jsxs)(`div`, {
                    className: `flex items-center gap-3`,
                    children: [(0,
                    f.jsx)(t, {
                        to: `/whitepaper`,
                        className: `hidden h-10 items-center rounded-[3px] border border-primary/50 px-5 text-[10px] font-medium uppercase tracking-[0.22em] text-primary transition-colors hover:bg-primary hover:text-[#080808] sm:inline-flex`,
                        children: `Read the whitepaper`
                    }), (0,
                    f.jsx)(`button`, {
                        type: `button`,
                        onClick: () => r(!0),
                        "aria-label": `Open menu`,
                        className: `inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/10 text-foreground lg:hidden`,
                        children: (0,
                        f.jsx)(u, {
                            className: `h-4 w-4`
                        })
                    })]
                })]
            })
        }), n && (0,
        f.jsxs)(`div`, {
            className: `fixed inset-0 z-[60] flex flex-col bg-[#080808]/98 backdrop-blur-2xl lg:hidden`,
            children: [(0,
            f.jsxs)(`div`, {
                className: `flex h-[72px] items-center justify-between px-5`,
                children: [(0,
                f.jsxs)(`div`, {
                    className: `flex items-center gap-3`,
                    children: [(0,
                    f.jsx)(p, {
                        className: `h-8 w-8`
                    }), (0,
                    f.jsx)(`span`, {
                        className: `font-heading text-[15px] font-bold uppercase tracking-[0.42em]`,
                        children: `ZYN`
                    })]
                }), (0,
                f.jsx)(`button`, {
                    type: `button`,
                    onClick: () => r(!1),
                    "aria-label": `Close menu`,
                    className: `inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/10`,
                    children: (0,
                    f.jsx)(d, {
                        className: `h-4 w-4`
                    })
                })]
            }), (0,
            f.jsxs)(`nav`, {
                className: `flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-6`,
                children: [m.map(e => (0,
                f.jsx)(`a`, {
                    href: a(e.id),
                    onClick: () => r(!1),
                    className: `border-b border-white/[0.06] py-4 font-display text-3xl font-light text-foreground`,
                    children: e.label
                }, e.id)), (0,
                f.jsx)(t, {
                    to: `/whitepaper`,
                    onClick: () => r(!1),
                    className: `mt-8 inline-flex h-12 items-center justify-center rounded-[3px] bg-primary text-[11px] font-semibold uppercase tracking-[0.22em] text-[#080808]`,
                    children: `Read the whitepaper`
                })]
            })]
        })]
    })
}
var g = [{
    label: `Home`,
    id: `top`
}, {
    label: `About`,
    id: `about`
}, {
    label: `Tokenomics`,
    id: `tokenomics`
}, {
    label: `Roadmap`,
    id: `roadmap`
}, {
    label: `Whitepaper`,
    id: `whitepaper`
}, {
    label: `Transparency`,
    id: `transparency`
}];
function _({home: e=!0}) {
    let n = t => e ? `#${t}` : `/#${t}`;
    return (0,
    f.jsx)(`footer`, {
        className: `relative overflow-hidden border-t border-white/[0.06] bg-[#060606]`,
        children: (0,
        f.jsxs)(`div`, {
            className: `mx-auto w-full max-w-[1280px] px-5 pt-16 sm:px-8`,
            children: [(0,
            f.jsxs)(`div`, {
                className: `flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between`,
                children: [(0,
                f.jsxs)(`div`, {
                    className: `max-w-[320px]`,
                    children: [(0,
                    f.jsxs)(`div`, {
                        className: `flex items-center gap-3`,
                        children: [(0,
                        f.jsx)(p, {
                            className: `h-9 w-9`
                        }), (0,
                        f.jsx)(`span`, {
                            className: `font-heading text-[15px] font-bold uppercase tracking-[0.42em] text-foreground`,
                            children: `ZYN`
                        })]
                    }), (0,
                    f.jsx)(`p`, {
                        className: `mt-5 font-display text-lg uppercase tracking-[0.14em] text-primary/90`,
                        children: `The future is gold.`
                    }), (0,
                    f.jsx)(`p`, {
                        className: `mt-4 text-[13px] leading-relaxed text-muted-foreground`,
                        children: `A conceptual digital community project built around ambition, transparency and a premium visual identity.`
                    })]
                }), (0,
                f.jsxs)(`div`, {
                    className: `grid grid-cols-2 gap-10 sm:gap-16`,
                    children: [(0,
                    f.jsxs)(`div`, {
                        children: [(0,
                        f.jsx)(`p`, {
                            className: `text-[10px] uppercase tracking-[0.3em] text-muted-foreground/80`,
                            children: `Explore`
                        }), (0,
                        f.jsx)(`ul`, {
                            className: `mt-4 space-y-3`,
                            children: g.map(e => (0,
                            f.jsx)(`li`, {
                                children: (0,
                                f.jsx)(`a`, {
                                    href: n(e.id),
                                    className: `text-[13px] text-foreground/80 transition-colors hover:text-primary`,
                                    children: e.label
                                })
                            }, e.id))
                        })]
                    }), (0,
                    f.jsxs)(`div`, {
                        children: [(0,
                        f.jsx)(`p`, {
                            className: `text-[10px] uppercase tracking-[0.3em] text-muted-foreground/80`,
                            children: `Document`
                        }), (0,
                        f.jsxs)(`ul`, {
                            className: `mt-4 space-y-3`,
                            children: [(0,
                            f.jsx)(`li`, {
                                children: (0,
                                f.jsx)(t, {
                                    to: `/whitepaper`,
                                    className: `text-[13px] text-foreground/80 transition-colors hover:text-primary`,
                                    children: `Whitepaper`
                                })
                            }), (0,
                            f.jsx)(`li`, {
                                children: (0,
                                f.jsx)(`a`, {
                                    href: n(`updates`),
                                    className: `text-[13px] text-foreground/80 transition-colors hover:text-primary`,
                                    children: `Project notes`
                                })
                            }), (0,
                            f.jsx)(`li`, {
                                children: (0,
                                f.jsx)(`a`, {
                                    href: `mailto:hello@zynofficial.com`,
                                    className: `text-[13px] text-foreground/80 transition-colors hover:text-primary`,
                                    children: `Contact`
                                })
                            })]
                        })]
                    })]
                })]
            }), (0,
            f.jsx)(`button`, {
                type: `button`,
                onClick: () => window.scrollTo({
                    top: 0,
                    behavior: `smooth`
                }),
                className: `mt-14 block w-full text-left`,
                "aria-label": `Back to top`,
                children: (0,
                f.jsx)(`span`, {
                    className: `zyn-outline-word block select-none font-heading text-[clamp(4rem,20vw,16rem)] font-extrabold leading-[0.8] tracking-[-0.03em]`,
                    children: `ZYN`
                })
            }), (0,
            f.jsxs)(`div`, {
                className: `mt-8 border-t border-white/[0.06] py-7`,
                children: [(0,
                f.jsx)(`p`, {
                    className: `max-w-[860px] text-[11px] leading-relaxed text-muted-foreground/85`,
                    children: `ZYN is currently a conceptual project. No official token, smart contract, liquidity pool or public trading market exists at this stage. Tokenomics and roadmap details are preliminary and may change. Cryptocurrency projects involve substantial risks, and no financial returns or future market value are guaranteed.`
                }), (0,
                f.jsxs)(`div`, {
                    className: `mt-6 flex flex-col gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground/75 sm:flex-row sm:items-center sm:justify-between`,
                    children: [(0,
                    f.jsx)(`span`, {
                        children: `© 2026 ZYN · All rights reserved.`
                    }), (0,
                    f.jsx)(`span`, {
                        children: `zynofficial.com · Conceptual project`
                    })]
                })]
            })]
        })
    })
}
export {l as i, h as n, p as r, _ as t};
