import {a as e, c as t, i as n, l as r, n as i, o as a, r as o, s, t as c, u as l} from "./index-Cqcj0CWB.js";
import {i as u, n as d, r as f, t as p} from "./Footer-CXzWJc75.js";
function m(e) {
    if (Array.isArray(e))
        return e.flatMap(e => m(e));
    if (typeof e != `string`)
        return [];
    let t = [], n = 0, r, i, a, o, s, c = () => {
        for (; n < e.length && /\s/.test(e.charAt(n)); )
            n += 1;
        return n < e.length
    }
    , l = () => (i = e.charAt(n),
    i !== `=` && i !== `;` && i !== `,`);
    for (; n < e.length; ) {
        for (r = n,
        s = !1; c(); )
            if (i = e.charAt(n),
            i === `,`) {
                for (a = n,
                n += 1,
                c(),
                o = n; n < e.length && l(); )
                    n += 1;
                n < e.length && e.charAt(n) === `=` ? (s = !0,
                n = o,
                t.push(e.slice(r, a)),
                r = n) : n = a + 1
            } else
                n += 1;
        (!s || n >= e.length) && t.push(e.slice(r))
    }
    return t
}
function h(e) {
    return e instanceof Headers ? e : Array.isArray(e) || typeof e == `object` ? new Headers(e) : null
}
function g(...e) {
    return e.reduce( (e, t) => {
        let n = h(t);
        if (!n)
            return e;
        for (let[t,r] of n.entries())
            t === `set-cookie` ? m(r).forEach(t => e.append(`set-cookie`, t)) : e.set(t, r);
        return e
    }
    , new Headers)
}
function _(e) {
    return e !== `__proto__` && e !== `constructor` && e !== `prototype`
}
function v(e, t) {
    let n = Object.create(null);
    if (e)
        for (let t of Object.keys(e))
            _(t) && (n[t] = e[t]);
    if (t && typeof t == `object`)
        for (let e of Object.keys(t))
            _(e) && (n[e] = t[e]);
    return n
}
function y(e) {
    if (!e)
        return Object.create(null);
    let t = Object.create(null);
    for (let n of Object.keys(e))
        _(n) && (t[n] = e[n]);
    return t
}
var b = () => {
    throw Error(`createServerOnlyFn() functions can only be called on the server!`)
}
  , x = (e, n) => {
    let r = n || e || {};
    r.method === void 0 && (r.method = `GET`);
    let i = e => x(void 0, {
        ...r,
        validator: e,
        inputValidator: e
    });
    return Object.assign(e => x(void 0, {
        ...r,
        ...e
    }), {
        options: r,
        middleware: e => {
            let n = [...r.middleware || []];
            e.forEach(e => {
                t in e ? e.options.middleware && n.push(...e.options.middleware) : n.push(e)
            }
            );
            let i = x(void 0, {
                ...r,
                middleware: n
            });
            return i[t] = !0,
            i
        }
        ,
        validator: i,
        inputValidator: i,
        handler: (...e) => {
            let[t,n] = e
              , i = {
                ...r,
                extractedFn: t,
                serverFn: n
            }
              , o = [...i.middleware || [], T(i)];
            return t.method = r.method,
            Object.assign(async e => {
                let n = await S(o, `client`, {
                    ...t,
                    ...i,
                    data: e?.data,
                    headers: e?.headers,
                    signal: e?.signal,
                    fetch: e?.fetch,
                    context: y()
                })
                  , r = a(n.error);
                if (r)
                    throw r;
                if (n.error)
                    throw n.error;
                return n.result
            }
            , {
                ...t,
                method: r.method,
                __executeServer: async e => {
                    let n = b()
                      , i = n.contextAfterGlobalMiddlewares;
                    return await S(o, `server`, {
                        ...t,
                        data: e.data,
                        method: e.method ?? r.method,
                        serverFnMeta: t.serverFnMeta,
                        context: v(e.context, i),
                        request: n.request
                    }).then(e => ({
                        result: e.result,
                        error: e.error,
                        context: e.sendContext
                    }))
                }
            })
        }
    })
}
;
async function S(t, n, r) {
    let i = C([...s()?.functionMiddleware || [], ...t]);
    if (n === `server`) {
        let e = b({
            throwIfNotFound: !1
        });
        e?.executedRequestMiddlewares && (i = i.filter(t => !e.executedRequestMiddlewares.has(t)))
    }
    let a = async t => {
        let r = i.shift();
        if (!r)
            return t;
        try {
            let i = `validator` in r.options ? r.options.validator : void 0;
            !i && `inputValidator` in r.options && (i = r.options.inputValidator),
            i && n === `server` && (t.data = await w(i, t.data));
            let o;
            if (n === `client` ? `client` in r.options && (o = r.options.client) : `server` in r.options && (o = r.options.server),
            o) {
                let n = async (e={}) => {
                    let n = await a({
                        ...t,
                        ...e,
                        context: v(t.context, e.context),
                        sendContext: v(t.sendContext, e.sendContext),
                        headers: g(t.headers, e.headers),
                        _callSiteFetch: t._callSiteFetch,
                        fetch: t._callSiteFetch ?? e.fetch ?? t.fetch,
                        result: e.result === void 0 ? e instanceof Response ? e : t.result : e.result,
                        error: e.error ?? t.error
                    });
                    if (n.error)
                        throw n.error;
                    return n
                }
                  , r = await o({
                    ...t,
                    next: n
                });
                if (e(r))
                    return {
                        ...t,
                        error: r
                    };
                if (r instanceof Response)
                    return {
                        ...t,
                        result: r
                    };
                if (!r)
                    throw Error(`User middleware returned undefined. You must call next() or return a result in your middlewares.`);
                return r
            }
            return a(t)
        } catch (e) {
            return {
                ...t,
                error: e
            }
        }
    }
    ;
    return a({
        ...r,
        headers: r.headers || {},
        sendContext: r.sendContext || {},
        context: r.context || y(),
        _callSiteFetch: r.fetch
    })
}
function C(e, t=100) {
    let n = new Set
      , r = []
      , i = (e, a) => {
        if (a > t)
            throw Error(`Middleware nesting depth exceeded maximum of ${t}. Check for circular references.`);
        e.forEach(e => {
            e.options.middleware && i(e.options.middleware, a + 1),
            n.has(e) || (n.add(e),
            r.push(e))
        }
        )
    }
    ;
    return i(e, 0),
    r
}
async function w(e, t) {
    if (e == null)
        return {};
    if (`~standard` in e) {
        let n = await e[`~standard`].validate(t);
        if (n.issues)
            throw Error(JSON.stringify(n.issues, void 0, 2));
        return n.value
    }
    if (`parse` in e)
        return e.parse(t);
    if (typeof e == `function`)
        return e(t);
    throw Error(`Invalid validator type!`)
}
function T(e) {
    return {
        "~types": void 0,
        options: {
            inputValidator: e.validator ?? e.inputValidator,
            client: async ({next: t, sendContext: n, fetch: r, ...i}) => {
                let a = {
                    ...i,
                    context: n,
                    fetch: r
                };
                return t(await e.extractedFn?.(a))
            }
            ,
            server: async ({next: t, ...n}) => {
                let r = await e.serverFn?.(n);
                return t({
                    ...n,
                    result: r
                })
            }
        }
    }
}
var E = u(`ArrowRight`, [[`path`, {
    d: `M5 12h14`,
    key: `1ays0h`
}], [`path`, {
    d: `m12 5 7 7-7 7`,
    key: `xquz4c`
}]])
  , D = u(`Check`, [[`path`, {
    d: `M20 6 9 17l-5-5`,
    key: `1gmf2c`
}]])
  , O = u(`Crown`, [[`path`, {
    d: `M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z`,
    key: `1vdc57`
}], [`path`, {
    d: `M5 21h14`,
    key: `11awu3`
}]])
  , ee = u(`Instagram`, [[`rect`, {
    width: `20`,
    height: `20`,
    x: `2`,
    y: `2`,
    rx: `5`,
    ry: `5`,
    key: `2e1cvw`
}], [`path`, {
    d: `M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z`,
    key: `9exkf1`
}], [`line`, {
    x1: `17.5`,
    x2: `17.51`,
    y1: `6.5`,
    y2: `6.5`,
    key: `r4j83e`
}]])
  , k = u(`LoaderCircle`, [[`path`, {
    d: `M21 12a9 9 0 1 1-6.219-8.56`,
    key: `13zald`
}]])
  , A = u(`Lock`, [[`rect`, {
    width: `18`,
    height: `11`,
    x: `3`,
    y: `11`,
    rx: `2`,
    ry: `2`,
    key: `1w4ew1`
}], [`path`, {
    d: `M7 11V7a5 5 0 0 1 10 0v4`,
    key: `fwvmzm`
}]])
  , j = u(`Send`, [[`path`, {
    d: `M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z`,
    key: `1ffxy3`
}], [`path`, {
    d: `m21.854 2.147-10.94 10.939`,
    key: `12cjpa`
}]])
  , M = l(r(), 1)
  , N = {
    "media.base44.com": `/images/public/`,
    "static.wixstatic.com": `/media/`
}
  , P = {
    OPTIMIZED: `optimized`,
    ORIGINAL: `original`,
    FALLBACK: `fallback`
}
  , te = [1, 2, 3]
  , ne = 6e3;
function re(e) {
    let t = {}
      , n = {};
    for (let[r,i] of Object.entries(e))
        r.startsWith(`data-`) ? t[r] = i : n[r] = i;
    return {
        wrapperProps: t,
        imageProps: n
    }
}
function ie(e, t, n) {
    let r = new Set((e || ``).split(/\s+/))
      , i = new Set(n.split(/\s+/));
    return t.split(/\s+/).filter(e => ![`inline-block`, `relative`].includes(e) || !i.has(e) || r.has(e)).join(` `)
}
function ae(e) {
    try {
        let t = new URL(e);
        if (t.protocol !== `https:` || t.username || t.password || t.port && t.port !== `443`)
            return null;
        let n = N[t.hostname];
        if (!n)
            return null;
        let r = t.pathname.match(/^(.*)\/v1\/(?:fill|fit)\/[^/]+\/[^/]+$/i)
          , i = r ? r[1] : t.pathname
          , a = i.split(`/`).pop();
        return !i.startsWith(n) || !a || !/\.[a-z0-9]+$/i.test(a) || /\.svg$/i.test(a) ? null : {
            baseUrl: `${t.origin}${i}`,
            filename: a
        }
    } catch {
        return null
    }
}
var F = e => Math.min(Math.max(Math.round(e), 1), ne)
  , I = e => Math.min(1, Math.max(0, e));
function L({baseUrl: e, filename: t}, {width: n, height: r, crop: i, focalPoint: a, quality: o}) {
    let s = [`w_${F(n)}`, `h_${F(r || n)}`];
    i && s.push(a ? `fp_${I(a.x).toFixed(2)}_${I(a.y).toFixed(2)}` : `al_c`);
    let c = /\.gif$/i.test(t) ? `enc_webp` : `enc_auto`;
    return s.push(`q_${o}`, `usm_0.66_1.00_0.01`, c, `quality_auto`),
    `${e}/v1/${i ? `fill` : `fit`}/${s.join(`,`)}/${t}`
}
function R(e, t) {
    return te.map(n => `${L(e, {
        ...t,
        width: t.width * n,
        height: t.height ? t.height * n : void 0
    })} ${n}x`).join(`, `)
}
function z(e, t) {
    return t?.baseUrl || e
}
function B(e) {
    return e === P.OPTIMIZED ? P.ORIGINAL : P.FALLBACK
}
function V(e) {
    let[t,n] = M.useState(null);
    return M.useLayoutEffect( () => {
        let t = e.current;
        if (!t)
            return;
        let r = t.getBoundingClientRect();
        n({
            width: r.width,
            height: r.height
        });
        let i = new ResizeObserver( ([e]) => {
            let {width: t, height: r} = e.contentRect;
            n({
                width: t,
                height: r
            })
        }
        );
        return i.observe(t),
        () => i.disconnect()
    }
    , [e]),
    t
}
function H({parsed: e, fittingType: t, focalPoint: n, quality: r, className: i, onLoad: a, onSourceChange: o}, s) {
    let l = M.useRef(null)
      , u = M.useRef(null)
      , d = V(l)
      , [f,p] = M.useState(!1);
    M.useImperativeHandle(s, () => u.current),
    M.useEffect( () => p(!1), [e.baseUrl]),
    M.useEffect( () => {
        let e = l.current
          , t = t => o(t.detail.src, ie(i, e.className, c(`inline-block relative`, i)));
        return e.addEventListener(`base44:image-replace`, t),
        () => e.removeEventListener(`base44:image-replace`, t)
    }
    , [i, o]);
    let m = t !== `fit`;
    return {
        wrapperRef: l,
        imgRef: u,
        loaded: f,
        options: d && {
            width: d.width || 1024,
            height: d.height || void 0,
            crop: m,
            focalPoint: m ? n : void 0,
            quality: r
        },
        handleLoad: e => {
            p(!0),
            a?.(e)
        }
    }
}
var U = o()
  , W = M.forwardRef( ({src: e, parsed: t, fittingType: n, focalPoint: r, quality: i, className: a, style: o, aspectRatio: s, onLoad: l, onSourceChange: u, ...d}, f) => {
    let {wrapperRef: p, imgRef: m, loaded: h, options: g, handleLoad: _} = H({
        parsed: t,
        fittingType: n,
        focalPoint: r,
        quality: i,
        className: a,
        onLoad: l,
        onSourceChange: u
    }, f)
      , {wrapperProps: v, imageProps: y} = re(d);
    return (0,
    U.jsx)(`span`, {
        ref: p,
        className: c(`inline-block relative`, a),
        style: {
            aspectRatio: s,
            ...o
        },
        ...v,
        "data-base44-image": ``,
        "data-base44-image-src": e,
        children: (0,
        U.jsxs)(`span`, {
            "data-source-location": void 0,
            className: `block relative w-full h-full overflow-hidden`,
            children: [g && !h && (0,
            U.jsx)(`img`, {
                "data-source-location": void 0,
                src: L(t, {
                    ...g,
                    width: 20,
                    height: g.height ? Math.max(1, Math.round(20 * g.height / g.width)) : void 0,
                    quality: 20
                }),
                alt: ``,
                "aria-hidden": `true`,
                className: `w-full h-full inset-0 absolute`,
                style: {
                    objectFit: n === `fit` ? `contain` : `cover`,
                    filter: `blur(10px)`,
                    transform: `scale(1.1)`
                }
            }), g && (0,
            U.jsx)(`img`, {
                "data-source-location": void 0,
                ref: m,
                src: L(t, g),
                srcSet: R(t, g),
                loading: `lazy`,
                className: c(`w-full h-full inset-0 absolute`, n === `fit` ? `object-contain` : `object-cover`),
                onLoad: _,
                ...y
            })]
        })
    })
}
);
W.displayName = `ResponsiveImage`;
var G = `https://static.wixstatic.com/media/12d367_4f26ccd17f8f4e3a8958306ea08c2332~mv2.png`
  , K = M.forwardRef( ({src: e, fittingType: t=`fill`, originWidth: n, originHeight: r, focalPointX: i, focalPointY: a, quality: o=90, onError: s, ...c}, l) => {
    let[u,d] = M.useState(null)
      , f = u?.source === e ? u : null
      , p = f ? f.value : e
      , m = (t, n) => d({
        source: e,
        value: t,
        className: n,
        sourceClassName: c.className
    });
    M.useEffect( () => d(null), [e]);
    let h = p && p !== G ? ae(p) : null
      , g = h ? P.OPTIMIZED : P.ORIGINAL
      , [_,v] = M.useState({
        src: p,
        mode: g
    })
      , y = _.src === p ? _.mode : g;
    M.useEffect( () => {
        v({
            src: p,
            mode: g
        })
    }
    , [p, g]);
    let b = e => {
        if (y === P.FALLBACK)
            return;
        let t = B(y);
        v({
            src: p,
            mode: t
        }),
        t === P.FALLBACK && s?.(e)
    }
      , x = {
        ...c,
        className: f && f.sourceClassName === c.className ? f.className : c.className,
        onError: b
    };
    if (!p)
        return (0,
        U.jsx)(`img`, {
            ref: l,
            src: G,
            ...x,
            "data-empty-image": !0
        });
    let S = y === P.OPTIMIZED ? h : null;
    if (!S) {
        let e = y === P.FALLBACK
          , t = e ? G : z(p, h);
        return (0,
        U.jsx)(`img`, {
            ref: l,
            src: t,
            ...x,
            "data-error-image": e || void 0
        })
    }
    let C = typeof i == `number` && typeof a == `number` ? {
        x: i,
        y: a
    } : void 0
      , w = n && r ? `${n} / ${r}` : void 0;
    return (0,
    U.jsx)(W, {
        ref: l,
        src: p,
        parsed: S,
        onSourceChange: m,
        fittingType: t,
        focalPoint: C,
        quality: o,
        aspectRatio: w,
        ...x
    })
}
);
K.displayName = `Image`;
function q({emblemClass: e=`h-16 w-16`, wordClass: t=`text-3xl`, className: n=``}) {
    return (0,
    U.jsxs)(`div`, {
        className: `flex flex-col items-center ${n}`,
        children: [(0,
        U.jsx)(f, {
            className: e
        }), (0,
        U.jsx)(`span`, {
            className: `mt-4 font-heading font-extrabold uppercase leading-none tracking-[0.34em] text-foreground ${t}`,
            style: {
                paddingLeft: `0.34em`
            },
            children: `ZYN`
        })]
    })
}
var J = Array.from({
    length: 24
}, (e, t) => ({
    left: (t * 37 + 11) % 100,
    top: (t * 53 + 5) % 88,
    size: 1 + t % 3,
    delay: (t % 9 * .9).toFixed(1),
    duration: (8 + t % 5 * 1.8).toFixed(1),
    drift: (t % 2 == 0 ? 1 : -1) * (8 + t % 4 * 6)
}));
function oe() {
    return (0,
    U.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute inset-0 overflow-hidden`,
        children: J.map( (e, t) => (0,
        U.jsx)(`span`, {
            className: `zyn-particle`,
            style: {
                left: `${e.left}%`,
                top: `${e.top}%`,
                width: `${e.size}px`,
                height: `${e.size}px`,
                animationDuration: `${e.duration}s`,
                animationDelay: `${e.delay}s`,
                "--drift": `${e.drift}px`
            }
        }, t))
    })
}
var se = [{
    src: `https://media.base44.com/images/public/6b0b6590300891caaebb1787/90f3be5c273b67467f69a7ff667a6395_generated_87850688.png`,
    alt: `Molten gold pouring into a precision-cut Z mould`
}, {
    src: `https://media.base44.com/images/public/6b0b6590300891caaebb1787/44af9b62c2455f71526ffb755aafbf5d_generated_8402b6ca.png`,
    alt: `Black marble vault with gold veins and a heavy golden door`
}, {
    src: `https://media.base44.com/images/public/6b0b6590300891caaebb1787/9a8dd51954ae2c5725e100b9ae9580e6_generated_7210ede0.png`,
    alt: `Stacked polished gold ingots under dramatic side light`
}];
function ce({text: e}) {
    let t = 0;
    return e.split(``).map( (e, n) => {
        if (e === ` `)
            return (0,
            U.jsx)(`span`, {
                className: `inline-block w-[0.32em]`
            }, n);
        let r = t++ * .07;
        return (0,
        U.jsx)(`span`, {
            className: `zyn-letter`,
            style: {
                animationDelay: `${r}s`
            },
            children: e
        }, n)
    }
    )
}
function le() {
    return (0,
    U.jsxs)(`section`, {
        id: `top`,
        className: `relative overflow-hidden bg-[#080808]`,
        children: [(0,
        U.jsx)(oe, {}), (0,
        U.jsx)(`div`, {
            className: `pointer-events-none absolute left-1/2 top-[-26%] h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.16),transparent_62%)] blur-3xl`
        }), (0,
        U.jsx)(`div`, {
            className: `pointer-events-none absolute inset-x-0 top-0 h-px zyn-hairline`
        }), (0,
        U.jsxs)(`div`, {
            className: `relative mx-auto flex w-full max-w-[1280px] flex-col px-5 pt-28 sm:px-8 sm:pt-32`,
            children: [(0,
            U.jsxs)(`div`, {
                className: `flex flex-col items-center text-center`,
                children: [(0,
                U.jsx)(`div`, {
                    className: `zyn-rise`,
                    children: (0,
                    U.jsx)(q, {
                        emblemClass: `h-16 w-16 sm:h-20 sm:w-20`,
                        wordClass: `text-[clamp(2rem,4.4vw,3rem)]`
                    })
                }), (0,
                U.jsx)(`h1`, {
                    className: `zyn-rise mt-9 font-display text-[clamp(2.1rem,5.4vw,4.3rem)] font-light uppercase leading-[1.08] tracking-[0.05em] text-[#F2EDE3]`,
                    style: {
                        animationDelay: `0.1s`
                    },
                    children: (0,
                    U.jsx)(ce, {
                        text: `THE FUTURE IS GOLD.`
                    })
                }), (0,
                U.jsx)(`p`, {
                    className: `zyn-rise mt-6 max-w-[430px] text-[15px] leading-relaxed text-muted-foreground sm:text-base`,
                    style: {
                        animationDelay: `0.22s`
                    },
                    children: `A new vision of digital community, ambition and innovation.`
                }), (0,
                U.jsxs)(`div`, {
                    className: `zyn-rise mt-10 flex flex-col items-center gap-3 sm:flex-row`,
                    style: {
                        animationDelay: `0.34s`
                    },
                    children: [(0,
                    U.jsx)(`a`, {
                        href: `#about`,
                        className: `inline-flex h-12 w-full items-center justify-center rounded-[2px] bg-primary px-8 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#080808] transition-colors hover:bg-[#F7E7C1] sm:w-auto`,
                        children: `Explore ZYN`
                    }), (0,
                    U.jsx)(i, {
                        to: `/whitepaper`,
                        className: `inline-flex h-12 w-full items-center justify-center rounded-[2px] border border-primary/50 px-8 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary transition-colors hover:border-primary hover:bg-primary/10 sm:w-auto`,
                        children: `Read the whitepaper`
                    })]
                }), (0,
                U.jsx)(`p`, {
                    className: `zyn-rise mt-6 text-[10px] uppercase tracking-[0.28em] text-muted-foreground/80`,
                    style: {
                        animationDelay: `0.42s`
                    },
                    children: `Conceptual project · No token issued`
                })]
            }), (0,
            U.jsx)(`div`, {
                className: `mt-14 grid h-[min(30vw,320px)] grid-cols-3 gap-3 overflow-hidden sm:mt-16 sm:gap-4`,
                children: se.map( (e, t) => (0,
                U.jsx)(`div`, {
                    className: t === 1 ? `translate-y-[clamp(12px,4vw,52px)]` : ``,
                    children: (0,
                    U.jsxs)(`figure`, {
                        className: `zyn-rise-photo relative m-0 h-[calc(100%+120px)] w-full overflow-hidden rounded-t-[14px] bg-[#0E0E0E]`,
                        style: {
                            animationDelay: `${.46 + t * .12}s`
                        },
                        children: [(0,
                        U.jsx)(K, {
                            src: e.src,
                            alt: e.alt,
                            className: `h-full w-full`,
                            fittingType: `fill`,
                            focalPointY: .35
                        }), (0,
                        U.jsx)(`div`, {
                            className: `pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/10 to-transparent`
                        })]
                    })
                }, e.src))
            })]
        })]
    })
}
var ue = [`The future is gold`, `$ZYN`, `Sovereign by design`, `$ZYN`, `Community owned`, `$ZYN`];
function Y() {
    return (0,
    U.jsx)(`div`, {
        className: `flex shrink-0 items-center`,
        children: ue.map( (e, t) => (0,
        U.jsxs)(`span`, {
            className: `flex items-center`,
            children: [(0,
            U.jsx)(`span`, {
                className: `px-7 font-heading text-[11px] uppercase tracking-[0.34em] text-primary/80 sm:text-[12px]`,
                children: e
            }), (0,
            U.jsx)(`span`, {
                className: `h-1 w-1 rotate-45 bg-primary/40`
            })]
        }, t))
    })
}
function de() {
    return (0,
    U.jsxs)(`div`, {
        className: `relative overflow-hidden border-y border-white/[0.06] bg-[#0B0B0B] py-5`,
        children: [(0,
        U.jsxs)(`div`, {
            className: `zyn-marquee`,
            children: [(0,
            U.jsx)(Y, {}), (0,
            U.jsx)(Y, {})]
        }), (0,
        U.jsx)(`div`, {
            className: `pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#080808] to-transparent`
        }), (0,
        U.jsx)(`div`, {
            className: `pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#080808] to-transparent`
        })]
    })
}
function fe() {
    return (0,
    U.jsx)(`section`, {
        id: `about`,
        className: `relative py-24 sm:py-32`,
        children: (0,
        U.jsxs)(`div`, {
            className: `mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16`,
            children: [(0,
            U.jsxs)(`div`, {
                className: `lg:col-span-6`,
                children: [(0,
                U.jsxs)(`p`, {
                    className: `flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary/70`,
                    children: [(0,
                    U.jsx)(`span`, {
                        className: `h-px w-10 bg-primary/40`
                    }), `About ZYN`]
                }), (0,
                U.jsxs)(`h2`, {
                    className: `mt-7 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-light uppercase leading-[1.12] tracking-[0.03em] text-[#F2EDE3]`,
                    children: [`More than a name.`, (0,
                    U.jsx)(`br`, {}), (0,
                    U.jsx)(`em`, {
                        className: `zyn-gold-text not-italic`,
                        children: `A vision.`
                    })]
                }), (0,
                U.jsx)(`p`, {
                    className: `mt-8 max-w-[520px] text-[15px] leading-relaxed text-muted-foreground sm:text-base`,
                    children: `ZYN is a conceptual digital community project built around ambition, transparency and a premium visual identity. Our vision is to explore the possibilities of blockchain technology while keeping community and responsible development at the center.`
                }), (0,
                U.jsxs)(`dl`, {
                    className: `mt-10 grid grid-cols-1 gap-5 border-t border-white/[0.07] pt-8 sm:grid-cols-2`,
                    children: [(0,
                    U.jsxs)(`div`, {
                        children: [(0,
                        U.jsx)(`dt`, {
                            className: `text-[10px] uppercase tracking-[0.28em] text-muted-foreground/85`,
                            children: `Status`
                        }), (0,
                        U.jsx)(`dd`, {
                            className: `mt-2 font-heading text-[13px] uppercase tracking-[0.1em] text-foreground/90`,
                            children: `Conceptual · Pre-development`
                        })]
                    }), (0,
                    U.jsxs)(`div`, {
                        children: [(0,
                        U.jsx)(`dt`, {
                            className: `text-[10px] uppercase tracking-[0.28em] text-muted-foreground/85`,
                            children: `Token`
                        }), (0,
                        U.jsx)(`dd`, {
                            className: `mt-2 font-heading text-[13px] uppercase tracking-[0.1em] text-foreground/90`,
                            children: `None created or issued`
                        })]
                    })]
                })]
            }), (0,
            U.jsx)(`div`, {
                className: `lg:col-span-6`,
                children: (0,
                U.jsxs)(`figure`, {
                    className: `relative m-0 overflow-hidden rounded-[2px] border border-white/[0.08]`,
                    children: [(0,
                    U.jsx)(K, {
                        src: `https://media.base44.com/images/public/6b0b6590300891caaebb1787/44af9b62c2455f71526ffb755aafbf5d_generated_8402b6ca.png`,
                        alt: `The ZYN vault: black marble walls veined with gold`,
                        className: `aspect-[4/3] w-full`,
                        fittingType: `fill`
                    }), (0,
                    U.jsx)(`div`, {
                        className: `pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent`
                    }), (0,
                    U.jsxs)(`figcaption`, {
                        className: `absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6`,
                        children: [(0,
                        U.jsx)(`span`, {
                            className: `text-[10px] uppercase tracking-[0.3em] text-[#EBCB8B]/80`,
                            children: `Identity study · The vault`
                        }), (0,
                        U.jsx)(`span`, {
                            className: `font-display text-sm italic text-[#F2EDE3]/80`,
                            children: `2026`
                        })]
                    })]
                })
            })]
        })
    })
}
var X = [{
    label: `Community`,
    value: 40,
    color: `#F7E7C1`,
    note: `Proposed for community programs, education and participation initiatives.`
}, {
    label: `Liquidity`,
    value: 25,
    color: `#EBCB8B`,
    note: `Proposed for liquidity provision, should a market ever be developed.`
}, {
    label: `Project reserve`,
    value: 15,
    color: `#C5A028`,
    note: `Proposed long-term reserve supporting the project's continuity.`
}, {
    label: `Development`,
    value: 10,
    color: `#8A6B2A`,
    note: `Proposed for research, design and technical development.`
}, {
    label: `Creator allocation`,
    value: 10,
    color: `#5E4A22`,
    note: `Proposed allocation for the project's creator, to be disclosed in full.`
}]
  , Z = 62
  , Q = 2 * Math.PI * Z;
function pe() {
    let[e,t] = (0,
    M.useState)(null)
      , n = 0
      , r = X.map(e => {
        let t = e.value / 100 * Q
          , r = {
            ...e,
            length: t,
            offset: n
        };
        return n += t,
        r
    }
    )
      , i = X.find(t => t.label === e) ?? null;
    return (0,
    U.jsx)(`section`, {
        id: `tokenomics`,
        className: `relative border-t border-white/[0.06] py-24 sm:py-32`,
        children: (0,
        U.jsxs)(`div`, {
            className: `mx-auto w-full max-w-[1280px] px-5 sm:px-8`,
            children: [(0,
            U.jsxs)(`div`, {
                className: `flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between`,
                children: [(0,
                U.jsxs)(`div`, {
                    children: [(0,
                    U.jsxs)(`p`, {
                        className: `flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary/70`,
                        children: [(0,
                        U.jsx)(`span`, {
                            className: `h-px w-10 bg-primary/40`
                        }), `Proposed tokenomics`]
                    }), (0,
                    U.jsx)(`h2`, {
                        className: `mt-7 max-w-[560px] font-display text-[clamp(2rem,4.4vw,3.4rem)] font-light uppercase leading-[1.12] tracking-[0.03em] text-[#F2EDE3]`,
                        children: `A conceptual distribution.`
                    })]
                }), (0,
                U.jsx)(`p`, {
                    className: `max-w-[360px] text-[14px] leading-relaxed text-muted-foreground`,
                    children: `An illustration of how a future allocation could be structured — not a commitment, a promise or a record of anything that exists.`
                })]
            }), (0,
            U.jsxs)(`div`, {
                className: `mt-14 grid grid-cols-1 gap-10 rounded-[2px] border border-white/[0.07] bg-[#0A0A0A] p-6 sm:p-10 lg:grid-cols-12 lg:gap-14`,
                children: [(0,
                U.jsxs)(`div`, {
                    className: `lg:col-span-5`,
                    children: [(0,
                    U.jsxs)(`div`, {
                        className: `relative mx-auto aspect-square w-full max-w-[320px]`,
                        children: [(0,
                        U.jsxs)(`svg`, {
                            viewBox: `0 0 160 160`,
                            className: `h-full w-full -rotate-90`,
                            children: [(0,
                            U.jsx)(`circle`, {
                                cx: `80`,
                                cy: `80`,
                                r: Z,
                                fill: `none`,
                                stroke: `rgba(255,255,255,0.05)`,
                                strokeWidth: `14`
                            }), r.map(n => {
                                let r = e === n.label;
                                return (0,
                                U.jsx)(`circle`, {
                                    cx: `80`,
                                    cy: `80`,
                                    r: Z,
                                    fill: `none`,
                                    stroke: n.color,
                                    strokeWidth: r ? 21 : 15,
                                    strokeDasharray: `${Math.max(n.length - 3, 0)} ${Q}`,
                                    strokeDashoffset: -n.offset,
                                    opacity: e && !r ? .32 : 1,
                                    className: `cursor-pointer transition-all duration-300`,
                                    onMouseEnter: () => t(n.label),
                                    onClick: () => t(r ? null : n.label)
                                }, n.label)
                            }
                            )]
                        }), (0,
                        U.jsxs)(`div`, {
                            className: `pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-8 text-center`,
                            children: [(0,
                            U.jsx)(`span`, {
                                className: `font-display text-[clamp(1.6rem,3.4vw,2.2rem)] font-light leading-none text-[#F2EDE3]`,
                                children: i ? `${i.value}%` : `1,000,000,000`
                            }), (0,
                            U.jsx)(`span`, {
                                className: `mt-2 text-[9px] uppercase tracking-[0.28em] text-muted-foreground/90`,
                                children: i ? i.label : `ZYN proposed supply`
                            })]
                        })]
                    }), (0,
                    U.jsx)(`p`, {
                        className: `mt-6 text-center text-[10px] uppercase tracking-[0.24em] text-muted-foreground/80`,
                        children: `Proposed maximum supply · 1,000,000,000 ZYN`
                    })]
                }), (0,
                U.jsx)(`div`, {
                    className: `lg:col-span-7`,
                    children: (0,
                    U.jsx)(`ul`, {
                        className: `divide-y divide-white/[0.07]`,
                        children: X.map(n => {
                            let r = e === n.label;
                            return (0,
                            U.jsx)(`li`, {
                                children: (0,
                                U.jsxs)(`button`, {
                                    type: `button`,
                                    onMouseEnter: () => t(n.label),
                                    onFocus: () => t(n.label),
                                    onClick: () => t(r ? null : n.label),
                                    "aria-pressed": r,
                                    className: `group flex w-full items-start gap-4 py-4 text-left`,
                                    children: [(0,
                                    U.jsx)(`span`, {
                                        className: `mt-[6px] h-2.5 w-2.5 shrink-0 rotate-45 transition-transform duration-300 group-hover:scale-125`,
                                        style: {
                                            backgroundColor: n.color
                                        }
                                    }), (0,
                                    U.jsxs)(`span`, {
                                        className: `flex-1`,
                                        children: [(0,
                                        U.jsxs)(`span`, {
                                            className: `flex items-baseline justify-between gap-4`,
                                            children: [(0,
                                            U.jsx)(`span`, {
                                                className: `font-heading text-[13px] uppercase tracking-[0.14em] transition-colors ${r ? `text-primary` : `text-foreground/90`}`,
                                                children: n.label
                                            }), (0,
                                            U.jsxs)(`span`, {
                                                className: `font-display text-xl font-light text-[#F2EDE3]`,
                                                children: [n.value, `%`]
                                            })]
                                        }), (0,
                                        U.jsx)(`span`, {
                                            className: `mt-1 block text-[13px] leading-relaxed transition-all duration-300 ${r ? `text-muted-foreground` : `text-muted-foreground/75`}`,
                                            children: n.note
                                        })]
                                    })]
                                })
                            }, n.label)
                        }
                        )
                    })
                })]
            }), (0,
            U.jsx)(`div`, {
                className: `mt-8 rounded-[2px] border border-primary/20 bg-primary/[0.04] p-5 sm:p-6`,
                children: (0,
                U.jsxs)(`p`, {
                    className: `text-[13px] leading-relaxed text-foreground/85`,
                    children: [(0,
                    U.jsx)(`span`, {
                        className: `font-heading text-[10px] uppercase tracking-[0.24em] text-primary/90`,
                        children: `Conceptual only —`
                    }), ` `, `no tokens have been created, minted, distributed or launched. These allocations are preliminary proposals and may change or never proceed.`]
                })
            })]
        })
    })
}
function me() {
    return (0,
    U.jsxs)(`section`, {
        id: `get-zyn`,
        className: `relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-32`,
        children: [(0,
        U.jsx)(`div`, {
            className: `pointer-events-none absolute left-1/2 top-0 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.10),transparent_65%)] blur-3xl`
        }), (0,
        U.jsx)(`div`, {
            className: `relative mx-auto w-full max-w-[1280px] px-5 sm:px-8`,
            children: (0,
            U.jsxs)(`div`, {
                className: `relative overflow-hidden rounded-[2px] border border-white/[0.08] bg-[#0A0A0A]`,
                children: [(0,
                U.jsx)(f, {
                    className: `pointer-events-none absolute -bottom-24 -right-16 h-[320px] w-[320px] opacity-[0.05]`
                }), (0,
                U.jsxs)(`div`, {
                    className: `relative grid grid-cols-1 gap-12 p-6 sm:p-10 lg:grid-cols-12 lg:gap-16 lg:p-14`,
                    children: [(0,
                    U.jsxs)(`div`, {
                        className: `lg:col-span-7`,
                        children: [(0,
                        U.jsxs)(`p`, {
                            className: `flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary/70`,
                            children: [(0,
                            U.jsx)(`span`, {
                                className: `h-px w-10 bg-primary/40`
                            }), `Token access`]
                        }), (0,
                        U.jsx)(`h2`, {
                            className: `mt-7 font-display text-[clamp(2.4rem,5.6vw,4.2rem)] font-light uppercase leading-[1.02] tracking-[0.05em] text-[#F2EDE3]`,
                            children: `Get ZYN`
                        }), (0,
                        U.jsx)(`p`, {
                            className: `mt-6 max-w-[440px] text-[15px] leading-relaxed text-muted-foreground sm:text-base`,
                            children: `Your journey into the ZYN ecosystem starts here.`
                        }), (0,
                        U.jsxs)(`dl`, {
                            className: `mt-10 max-w-[440px] divide-y divide-white/[0.07] border-y border-white/[0.07]`,
                            children: [(0,
                            U.jsxs)(`div`, {
                                className: `flex items-center justify-between gap-4 py-4`,
                                children: [(0,
                                U.jsx)(`dt`, {
                                    className: `text-[10px] uppercase tracking-[0.26em] text-muted-foreground/85`,
                                    children: `Token status`
                                }), (0,
                                U.jsxs)(`dd`, {
                                    className: `flex items-center gap-2.5`,
                                    children: [(0,
                                    U.jsxs)(`span`, {
                                        className: `relative flex h-2 w-2`,
                                        children: [(0,
                                        U.jsx)(`span`, {
                                            className: `absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E8A38B] opacity-50`
                                        }), (0,
                                        U.jsx)(`span`, {
                                            className: `relative inline-flex h-2 w-2 rounded-full bg-[#E8A38B]`
                                        })]
                                    }), (0,
                                    U.jsx)(`span`, {
                                        className: `font-heading text-[11px] uppercase tracking-[0.22em] text-[#E8A38B]`,
                                        children: `Not launched`
                                    })]
                                })]
                            }), (0,
                            U.jsxs)(`div`, {
                                className: `flex items-center justify-between gap-4 py-4`,
                                children: [(0,
                                U.jsx)(`dt`, {
                                    className: `text-[10px] uppercase tracking-[0.26em] text-muted-foreground/85`,
                                    children: `Blockchain`
                                }), (0,
                                U.jsx)(`dd`, {
                                    className: `font-heading text-[11px] uppercase tracking-[0.22em] text-foreground/85`,
                                    children: `To be announced`
                                })]
                            })]
                        })]
                    }), (0,
                    U.jsxs)(`div`, {
                        className: `flex flex-col justify-center lg:col-span-5`,
                        children: [(0,
                        U.jsxs)(`div`, {
                            className: `relative`,
                            children: [(0,
                            U.jsx)(`span`, {
                                className: `absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-primary/30 bg-[#0A0A0A] px-3 py-1 text-[9px] uppercase tracking-[0.28em] text-primary/85`,
                                children: `Coming soon`
                            }), (0,
                            U.jsxs)(`button`, {
                                type: `button`,
                                disabled: !0,
                                "aria-disabled": `true`,
                                "aria-describedby": `get-zyn-note`,
                                className: `flex h-14 w-full cursor-not-allowed items-center justify-center gap-3 rounded-[2px] border border-primary/25 bg-[linear-gradient(100deg,rgba(235,203,139,0.12),rgba(235,203,139,0.04))] text-[11px] font-semibold uppercase tracking-[0.28em] text-primary/55`,
                                children: [(0,
                                U.jsx)(A, {
                                    className: `h-3.5 w-3.5`
                                }), `Buy ZYN`]
                            })]
                        }), (0,
                        U.jsx)(`p`, {
                            id: `get-zyn-note`,
                            className: `mt-6 text-[13px] leading-relaxed text-muted-foreground`,
                            children: `ZYN is currently a conceptual project. No token has been created or issued, and no real token purchases are available at this stage.`
                        }), (0,
                        U.jsx)(`p`, {
                            className: `mt-3 text-[10px] uppercase tracking-[0.22em] text-muted-foreground/70`,
                            children: `Shown for illustration only · No payments accepted`
                        })]
                    })]
                })]
            })
        })]
    })
}
var he = [{
    n: `01`,
    title: `Foundation`,
    status: `Proposed`,
    items: [`Brand identity.`, `Logo and visual system.`, `Conceptual whitepaper.`, `Official website prototype.`]
}, {
    n: `02`,
    title: `Community`,
    status: `Proposed`,
    items: [`Community concept.`, `Educational content.`, `Feedback and transparency initiatives.`]
}, {
    n: `03`,
    title: `Research`,
    status: `Proposed`,
    items: [`Blockchain research.`, `Technical and legal feasibility assessment.`, `Security and transparency considerations.`]
}, {
    n: `04`,
    title: `Future development`,
    status: `Proposed`,
    items: [`Possible future development, subject to feasibility, appropriate adult oversight and legal review.`]
}];
function ge() {
    return (0,
    U.jsx)(`section`, {
        id: `roadmap`,
        className: `relative border-t border-white/[0.06] py-24 sm:py-32`,
        children: (0,
        U.jsxs)(`div`, {
            className: `mx-auto w-full max-w-[1280px] px-5 sm:px-8`,
            children: [(0,
            U.jsxs)(`p`, {
                className: `flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary/70`,
                children: [(0,
                U.jsx)(`span`, {
                    className: `h-px w-10 bg-primary/40`
                }), `Roadmap`]
            }), (0,
            U.jsxs)(`div`, {
                className: `mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between`,
                children: [(0,
                U.jsx)(`h2`, {
                    className: `max-w-[620px] font-display text-[clamp(2rem,4.4vw,3.4rem)] font-light uppercase leading-[1.12] tracking-[0.03em] text-[#F2EDE3]`,
                    children: `Proposed in four phases.`
                }), (0,
                U.jsx)(`p`, {
                    className: `max-w-[340px] text-[14px] leading-relaxed text-muted-foreground`,
                    children: `Nothing here is scheduled or complete. Each phase describes an intention, not a commitment.`
                })]
            }), (0,
            U.jsxs)(`div`, {
                className: `relative mt-16`,
                children: [(0,
                U.jsx)(`div`, {
                    className: `absolute left-0 right-0 top-0 hidden h-px bg-gradient-to-r from-[#EBCB8B]/50 via-[#EBCB8B]/15 to-transparent lg:block`
                }), (0,
                U.jsx)(`div`, {
                    className: `grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8`,
                    children: he.map(e => (0,
                    U.jsxs)(`div`, {
                        className: `relative pt-0 lg:pt-10`,
                        children: [(0,
                        U.jsx)(`span`, {
                            className: `absolute -top-[5px] left-0 hidden h-[9px] w-[9px] rotate-45 bg-primary lg:block`
                        }), (0,
                        U.jsxs)(`div`, {
                            className: `flex items-baseline justify-between gap-3`,
                            children: [(0,
                            U.jsx)(`span`, {
                                className: `font-display text-4xl font-light text-primary/80`,
                                children: e.n
                            }), (0,
                            U.jsx)(`span`, {
                                className: `rounded-full border border-white/10 px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-muted-foreground`,
                                children: e.status
                            })]
                        }), (0,
                        U.jsx)(`h3`, {
                            className: `mt-5 font-heading text-[15px] uppercase tracking-[0.18em] text-foreground`,
                            children: e.title
                        }), (0,
                        U.jsx)(`ul`, {
                            className: `mt-4 space-y-2.5`,
                            children: e.items.map(e => (0,
                            U.jsxs)(`li`, {
                                className: `flex items-start gap-2.5 text-[14px] leading-relaxed text-muted-foreground`,
                                children: [(0,
                                U.jsx)(`span`, {
                                    className: `mt-[8px] h-1 w-1 shrink-0 rotate-45 bg-primary/70`
                                }), e]
                            }, e))
                        })]
                    }, e.n))
                })]
            })]
        })
    })
}
var _e = [`Project overview`, `Vision and mission`, `Conceptual tokenomics`, `Community principles`, `Transparency`, `Risks and limitations`, `Future research`];
function ve() {
    return (0,
    U.jsxs)(`section`, {
        id: `whitepaper`,
        className: `relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-32`,
        children: [(0,
        U.jsx)(`div`, {
            className: `pointer-events-none absolute -left-40 top-1/3 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.09),transparent_65%)] blur-3xl`
        }), (0,
        U.jsxs)(`div`, {
            className: `relative mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16`,
            children: [(0,
            U.jsxs)(`div`, {
                className: `lg:col-span-5`,
                children: [(0,
                U.jsxs)(`p`, {
                    className: `flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary/70`,
                    children: [(0,
                    U.jsx)(`span`, {
                        className: `h-px w-10 bg-primary/40`
                    }), `The document`]
                }), (0,
                U.jsx)(`h2`, {
                    className: `mt-7 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-light uppercase leading-[1.12] tracking-[0.03em] text-[#F2EDE3]`,
                    children: `The whitepaper.`
                }), (0,
                U.jsx)(`p`, {
                    className: `mt-7 max-w-[420px] text-[15px] leading-relaxed text-muted-foreground`,
                    children: `A short, honest document. What ZYN intends to explore, what it proposes, what does not exist yet, and the risks that come with any project of this kind.`
                }), (0,
                U.jsxs)(i, {
                    to: `/whitepaper`,
                    className: `group mt-9 inline-flex h-12 items-center gap-3 rounded-[2px] bg-primary px-7 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#080808] transition-colors hover:bg-[#F7E7C1]`,
                    children: [`Read the whitepaper`, (0,
                    U.jsx)(E, {
                        className: `h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1`
                    })]
                }), (0,
                U.jsx)(`p`, {
                    className: `mt-4 text-[10px] uppercase tracking-[0.24em] text-muted-foreground/80`,
                    children: `Conceptual document · Draft v0.1`
                })]
            }), (0,
            U.jsx)(`div`, {
                className: `lg:col-span-7`,
                children: (0,
                U.jsxs)(`div`, {
                    className: `overflow-hidden rounded-[2px] border border-white/[0.08] bg-[#0A0A0A]`,
                    children: [(0,
                    U.jsx)(`div`, {
                        className: `border-b border-white/[0.07] px-6 py-4`,
                        children: (0,
                        U.jsx)(`span`, {
                            className: `font-heading text-[10px] uppercase tracking-[0.3em] text-primary/80`,
                            children: `Contents`
                        })
                    }), (0,
                    U.jsx)(`ol`, {
                        className: `divide-y divide-white/[0.06]`,
                        children: _e.map( (e, t) => (0,
                        U.jsx)(`li`, {
                            children: (0,
                            U.jsxs)(i, {
                                to: `/whitepaper`,
                                className: `group flex items-center gap-5 px-6 py-4 transition-colors hover:bg-white/[0.02]`,
                                children: [(0,
                                U.jsx)(`span`, {
                                    className: `font-heading text-[11px] tracking-[0.24em] text-primary/50`,
                                    children: String(t + 1).padStart(2, `0`)
                                }), (0,
                                U.jsx)(`span`, {
                                    className: `flex-1 font-display text-xl font-light text-[#F2EDE3] transition-colors group-hover:text-primary`,
                                    children: e
                                }), (0,
                                U.jsx)(E, {
                                    className: `h-4 w-4 -translate-x-1 text-primary/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-primary`
                                })]
                            })
                        }, e))
                    })]
                })
            })]
        })]
    })
}
var ye = [`Brand identity and visual system`, `Website prototype`, `Conceptual whitepaper`]
  , be = [`Token or smart contract`, `Liquidity pool`, `Public trading market`, `Partnerships or endorsements`];
function $() {
    return (0,
    U.jsx)(`section`, {
        id: `transparency`,
        className: `relative border-t border-white/[0.06] py-24 sm:py-32`,
        children: (0,
        U.jsxs)(`div`, {
            className: `mx-auto w-full max-w-[1280px] px-5 sm:px-8`,
            children: [(0,
            U.jsxs)(`p`, {
                className: `flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary/70`,
                children: [(0,
                U.jsx)(`span`, {
                    className: `h-px w-10 bg-primary/40`
                }), `Transparency and risk`]
            }), (0,
            U.jsx)(`h2`, {
                className: `mt-7 max-w-[640px] font-display text-[clamp(2rem,4.4vw,3.4rem)] font-light uppercase leading-[1.12] tracking-[0.03em] text-[#F2EDE3]`,
                children: `What is real, and what is not.`
            }), (0,
            U.jsxs)(`div`, {
                className: `mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12`,
                children: [(0,
                U.jsx)(`div`, {
                    className: `lg:col-span-7`,
                    children: (0,
                    U.jsxs)(`div`, {
                        className: `rounded-[2px] border border-primary/25 bg-primary/[0.04] p-6 sm:p-8`,
                        children: [(0,
                        U.jsx)(`span`, {
                            className: `font-heading text-[10px] uppercase tracking-[0.28em] text-primary/90`,
                            children: `Important disclosure`
                        }), (0,
                        U.jsx)(`p`, {
                            className: `mt-4 text-[14px] leading-relaxed text-foreground/90 sm:text-[15px]`,
                            children: `ZYN is currently a conceptual project. No official token, smart contract, liquidity pool or public trading market exists at this stage. Tokenomics and roadmap details are preliminary and may change. Cryptocurrency projects involve substantial risks, and no financial returns or future market value are guaranteed.`
                        })]
                    })
                }), (0,
                U.jsxs)(`div`, {
                    className: `grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-5`,
                    children: [(0,
                    U.jsxs)(`div`, {
                        children: [(0,
                        U.jsx)(`h3`, {
                            className: `text-[10px] uppercase tracking-[0.28em] text-muted-foreground/85`,
                            children: `Exists today`
                        }), (0,
                        U.jsx)(`ul`, {
                            className: `mt-4 space-y-3`,
                            children: ye.map(e => (0,
                            U.jsxs)(`li`, {
                                className: `flex items-start gap-2.5 text-[13px] leading-relaxed text-foreground/85`,
                                children: [(0,
                                U.jsx)(`span`, {
                                    className: `mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-primary`
                                }), e]
                            }, e))
                        })]
                    }), (0,
                    U.jsxs)(`div`, {
                        children: [(0,
                        U.jsx)(`h3`, {
                            className: `text-[10px] uppercase tracking-[0.28em] text-muted-foreground/85`,
                            children: `Does not exist`
                        }), (0,
                        U.jsx)(`ul`, {
                            className: `mt-4 space-y-3`,
                            children: be.map(e => (0,
                            U.jsxs)(`li`, {
                                className: `flex items-start gap-2.5 text-[13px] leading-relaxed text-muted-foreground`,
                                children: [(0,
                                U.jsx)(`span`, {
                                    className: `mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-white/20`
                                }), e]
                            }, e))
                        })]
                    })]
                })]
            })]
        })
    })
}
var xe = x({
    method: `POST`
}).handler(n(`9ea35a44235731c301c52cb7c438e20ef2391d1b4061fa6102f1dddc570dd2ab`));
function Se() {
    let[e,t] = (0,
    M.useState)(``)
      , [n,r] = (0,
    M.useState)(`idle`)
      , i = n === `joined` || n === `already`;
    return (0,
    U.jsx)(`section`, {
        id: `updates`,
        className: `relative border-t border-white/[0.06] py-20 sm:py-24`,
        children: (0,
        U.jsxs)(`div`, {
            className: `mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16`,
            children: [(0,
            U.jsxs)(`div`, {
                className: `lg:col-span-7`,
                children: [(0,
                U.jsxs)(`p`, {
                    className: `flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary/70`,
                    children: [(0,
                    U.jsx)(`span`, {
                        className: `h-px w-10 bg-primary/40`
                    }), `Project notes`]
                }), (0,
                U.jsx)(`h2`, {
                    className: `mt-6 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-light uppercase leading-[1.14] tracking-[0.03em] text-[#F2EDE3]`,
                    children: `Follow the concept.`
                }), (0,
                U.jsx)(`p`, {
                    className: `mt-5 max-w-[460px] text-[14px] leading-relaxed text-muted-foreground`,
                    children: `No token exists yet. If this concept moves forward, notes and documents will be shared here first — no hype, no promises.`
                })]
            }), (0,
            U.jsx)(`div`, {
                className: `lg:col-span-5`,
                children: i ? (0,
                U.jsxs)(`div`, {
                    className: `flex items-start gap-4 rounded-[2px] border border-primary/25 bg-[#0A0A0A] p-6`,
                    children: [(0,
                    U.jsx)(`span`, {
                        className: `mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 text-primary`,
                        children: (0,
                        U.jsx)(D, {
                            className: `h-4 w-4`
                        })
                    }), (0,
                    U.jsxs)(`div`, {
                        children: [(0,
                        U.jsx)(`p`, {
                            className: `font-display text-xl font-light text-[#F2EDE3]`,
                            children: `You're on the list.`
                        }), (0,
                        U.jsx)(`p`, {
                            className: `mt-2 text-[13px] leading-relaxed text-muted-foreground`,
                            children: n === `already` ? `This address is already registered for project notes.` : `We'll only write when there is something concrete to share.`
                        })]
                    })]
                }) : (0,
                U.jsxs)(`form`, {
                    onSubmit: async n => {
                        n.preventDefault(),
                        r(`loading`);
                        try {
                            let n = await xe({
                                data: {
                                    email: e
                                }
                            });
                            if (n.status === `invalid`) {
                                r(`invalid`);
                                return
                            }
                            r(n.status),
                            t(``)
                        } catch {
                            r(`error`)
                        }
                    }
                    ,
                    children: [(0,
                    U.jsxs)(`div`, {
                        className: `flex flex-col gap-3 sm:flex-row`,
                        children: [(0,
                        U.jsx)(`input`, {
                            type: `email`,
                            required: !0,
                            value: e,
                            onChange: e => {
                                t(e.target.value),
                                n !== `idle` && n !== `loading` && r(`idle`)
                            }
                            ,
                            placeholder: `you@domain.com`,
                            className: `h-12 w-full rounded-[2px] border border-white/10 bg-[#0A0A0A] px-4 text-[14px] text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:outline-none`
                        }), (0,
                        U.jsx)(`button`, {
                            type: `submit`,
                            disabled: n === `loading`,
                            className: `inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[2px] border border-primary/60 px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-[#080808] disabled:opacity-70`,
                            children: n === `loading` ? (0,
                            U.jsxs)(U.Fragment, {
                                children: [(0,
                                U.jsx)(k, {
                                    className: `h-3.5 w-3.5 animate-spin`
                                }), `Sending`]
                            }) : `Notify me`
                        })]
                    }), n === `invalid` && (0,
                    U.jsx)(`p`, {
                        className: `mt-3 text-[12px] text-[#E8A38B]`,
                        children: `Please enter a valid email address.`
                    }), n === `error` && (0,
                    U.jsx)(`p`, {
                        className: `mt-3 text-[12px] text-[#E8A38B]`,
                        children: `That did not go through. Please try again.`
                    }), (0,
                    U.jsx)(`p`, {
                        className: `mt-3 text-[11px] leading-relaxed text-muted-foreground/80`,
                        children: `Optional. Leave at any time. Nothing on this site is financial advice.`
                    })]
                })
            })]
        })
    })
}
var Ce = [{
    name: `Telegram`,
    icon: j,
    description: `Stay connected with official ZYN announcements and community updates.`,
    label: `Telegram — Coming soon`
}, {
    name: `Instagram`,
    icon: ee,
    description: `Discover the ZYN universe, visual identity, updates and community content.`,
    label: `Instagram — Coming soon`
}]
  , we = [{
    title: `Royal identity`,
    body: `A unique black-and-gold community identity.`
}, {
    title: `Meme culture`,
    body: `Creativity, humor and internet culture.`
}, {
    title: `Transparency`,
    body: `Clear communication and honest project updates.`
}];
function Te() {
    return (0,
    U.jsxs)(`section`, {
        id: `royal-community`,
        className: `relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-32`,
        children: [(0,
        U.jsx)(`div`, {
            className: `pointer-events-none absolute left-1/2 top-0 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(235,203,139,0.09),transparent_66%)] blur-3xl`
        }), (0,
        U.jsx)(O, {
            "aria-hidden": `true`,
            className: `pointer-events-none absolute -right-16 top-16 h-[300px] w-[300px] text-primary opacity-[0.035]`,
            strokeWidth: .6
        }), (0,
        U.jsxs)(`div`, {
            className: `relative mx-auto w-full max-w-[1280px] px-5 sm:px-8`,
            children: [(0,
            U.jsxs)(`div`, {
                className: `max-w-[720px]`,
                children: [(0,
                U.jsxs)(`p`, {
                    className: `flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary/70`,
                    children: [(0,
                    U.jsx)(`span`, {
                        className: `h-px w-10 bg-primary/40`
                    }), (0,
                    U.jsx)(O, {
                        className: `h-3 w-3`,
                        "aria-hidden": `true`
                    }), `The circle`]
                }), (0,
                U.jsx)(`h2`, {
                    className: `mt-7 font-display text-[clamp(2.2rem,5.4vw,4rem)] font-light uppercase leading-[1.04] tracking-[0.05em] text-[#F2EDE3]`,
                    children: `Royal community`
                }), (0,
                U.jsx)(`p`, {
                    className: `mt-5 font-heading text-[11px] uppercase tracking-[0.34em] text-primary/85`,
                    children: `One community. One vision.`
                }), (0,
                U.jsx)(`p`, {
                    className: `mt-6 max-w-[560px] text-[15px] leading-relaxed text-muted-foreground sm:text-base`,
                    children: `Welcome to ZYN Royals — a community built around creativity, internet culture, ambition and transparency.`
                })]
            }), (0,
            U.jsx)(`div`, {
                className: `mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 sm:gap-6`,
                children: Ce.map( ({name: e, icon: t, description: n, label: r}) => (0,
                U.jsxs)(`article`, {
                    className: `group relative overflow-hidden rounded-[2px] border border-white/[0.08] bg-[#0A0A0A] p-7 transition-colors duration-500 hover:border-primary/35 sm:p-9`,
                    children: [(0,
                    U.jsx)(`span`, {
                        className: `pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100`
                    }), (0,
                    U.jsxs)(`div`, {
                        className: `relative flex items-start justify-between gap-4`,
                        children: [(0,
                        U.jsx)(`span`, {
                            className: `flex h-11 w-11 items-center justify-center rounded-[2px] border border-primary/25 bg-primary/[0.06] text-primary transition-colors duration-500 group-hover:border-primary/50`,
                            children: (0,
                            U.jsx)(t, {
                                className: `h-[18px] w-[18px]`,
                                "aria-hidden": `true`
                            })
                        }), (0,
                        U.jsx)(O, {
                            "aria-hidden": `true`,
                            className: `h-4 w-4 text-primary/25 transition-colors duration-500 group-hover:text-primary/60`
                        })]
                    }), (0,
                    U.jsx)(`h3`, {
                        className: `relative mt-7 font-heading text-[14px] uppercase tracking-[0.26em] text-foreground`,
                        children: e
                    }), (0,
                    U.jsx)(`p`, {
                        className: `relative mt-3 max-w-[360px] text-[14px] leading-relaxed text-muted-foreground`,
                        children: n
                    }), (0,
                    U.jsx)(`button`, {
                        type: `button`,
                        disabled: !0,
                        "aria-disabled": `true`,
                        className: `relative mt-8 flex h-11 w-full cursor-not-allowed items-center justify-center rounded-[2px] border border-primary/25 bg-[linear-gradient(100deg,rgba(235,203,139,0.10),rgba(235,203,139,0.03))] text-[10px] font-semibold uppercase tracking-[0.24em] text-primary/60`,
                        children: r
                    }), (0,
                    U.jsx)(`span`, {
                        className: `absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-[#EBCB8B] to-transparent transition-all duration-700 group-hover:w-full`
                    })]
                }, e))
            }), (0,
            U.jsx)(`div`, {
                className: `mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[2px] border border-white/[0.07] bg-white/[0.06] md:grid-cols-3`,
                children: we.map( (e, t) => (0,
                U.jsxs)(`div`, {
                    className: `group relative bg-[#0A0A0A] p-7 transition-colors duration-500 hover:bg-[#0E0D0A] sm:p-9`,
                    children: [(0,
                    U.jsxs)(`div`, {
                        className: `flex items-center justify-between`,
                        children: [(0,
                        U.jsxs)(`span`, {
                            className: `font-heading text-[11px] tracking-[0.3em] text-primary/50`,
                            children: [`0`, t + 1]
                        }), (0,
                        U.jsx)(O, {
                            "aria-hidden": `true`,
                            className: `h-3.5 w-3.5 text-primary/20 transition-colors duration-500 group-hover:text-primary/55`
                        })]
                    }), (0,
                    U.jsx)(`h3`, {
                        className: `mt-6 font-display text-2xl font-light text-[#F2EDE3]`,
                        children: e.title
                    }), (0,
                    U.jsx)(`p`, {
                        className: `mt-3 text-[14px] leading-relaxed text-muted-foreground`,
                        children: e.body
                    })]
                }, e.title))
            }), (0,
            U.jsxs)(`div`, {
                className: `mt-16 flex flex-col items-center`,
                children: [(0,
                U.jsx)(`span`, {
                    className: `h-px w-24 zyn-hairline`
                }), (0,
                U.jsx)(`p`, {
                    className: `mt-8 text-center font-heading text-[clamp(0.7rem,1.5vw,0.95rem)] uppercase tracking-[0.42em] text-primary/85`,
                    children: `ZYN Royals — The future is gold.`
                })]
            })]
        })]
    })
}
function Ee() {
    return (0,
    U.jsxs)(`div`, {
        className: `min-h-screen bg-[#080808]`,
        children: [(0,
        U.jsx)(d, {}), (0,
        U.jsxs)(`main`, {
            children: [(0,
            U.jsx)(le, {}), (0,
            U.jsx)(de, {}), (0,
            U.jsx)(fe, {}), (0,
            U.jsx)(pe, {}), (0,
            U.jsx)(me, {}), (0,
            U.jsx)(ge, {}), (0,
            U.jsx)(ve, {}), (0,
            U.jsx)($, {}), (0,
            U.jsx)(Se, {}), (0,
            U.jsx)(Te, {})]
        }), (0,
        U.jsx)(p, {})]
    })
}
export {Ee as component};
