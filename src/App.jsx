import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { SITE, FORMATS, BRIEFS, MASCOT } from "./data.js";

const EASE = [0.22, 1, 0.36, 1];
const img = (slug) => `img/art/${slug}.webp`;

function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const C = motion[as];
  return (
    <C className={className} initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}>{children}</C>
  );
}

function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf, lenis;
    import("lenis").then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.1 });
      const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    });
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);
}

function KineticWords({ text, delay = 0, className = "" }) {
  return text.split(" ").map((w, i) => (
    <motion.span key={i} className={"inline-block pr-[0.22em] " + className}
      initial={{ opacity: 0, y: "0.55em", filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: EASE, delay: delay + i * 0.06 }}>{w}</motion.span>
  ));
}

function Logo({ className = "" }) {
  return (
    <span className={"flex items-center gap-2 " + className}>
      <img src="img/logo.png" alt="" className="h-8 w-8" />
      <span className="text-[21px] font-bold tracking-[-0.03em] text-navy">BlogSEO</span>
    </span>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 text-[15px] font-medium text-stone md:flex">
          <a href="#briefs" className="hover:text-ink">Ten briefs</a>
          <a href="#monday" className="hover:text-ink">Monday drop</a>
          <a href="#rules" className="hover:text-ink">Keep or cut</a>
          <a href="#mascot" className="hover:text-ink">The spider</a>
          <a href="#plan" className="hover:text-ink">Plan</a>
        </nav>
        <a href="#briefs" className="rounded-full bg-blue px-4 py-2 text-[14px] font-semibold text-white transition hover:bg-blue2 md:px-5">Open a brief</a>
      </div>
    </header>
  );
}

/* ---------- phone that plays a brief like a short video ---------- */
const DUR = 2600;
function Icon({ d }) {
  return <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
}
function BriefPlayer({ brief, hook, className = "" }) {
  const frames = useMemo(() => [{ kind: "hook" }, ...brief.frames.map((t, k) => ({ kind: k % 2 ? "pill" : "card", text: t }))], [brief]);
  const [i, setI] = useState(0);
  const n = frames.length;
  useEffect(() => { setI(0); }, [brief.slug, hook]);
  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % n), i === 0 ? DUR + 900 : DUR);
    return () => clearTimeout(t);
  }, [i, n, brief.slug, hook]);
  const f = frames[i];
  const dur = (i === 0 ? DUR + 900 : DUR) / 1000;
  const fmt = FORMATS[brief.format];
  return (
    <div className={"phone mx-auto " + className}>
      <div className="phone-screen" style={{ aspectRatio: "9 / 16" }}>
        <AnimatePresence initial={false}>
          <motion.div key={brief.slug + i + f.kind} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            {f.kind === "card" ? (
              <div className="absolute inset-0" style={{ background: `radial-gradient(80% 60% at 80% 10%, ${fmt.color}cc, transparent 70%), #10163f` }}>
                <div className="grid-bg absolute inset-0 opacity-40" />
                <img src={img(brief.slug)} alt="" className="absolute inset-x-0 bottom-0 h-[42%] w-full object-cover opacity-30 [mask-image:linear-gradient(transparent,#000)]" />
              </div>
            ) : (
              <>
                <img src={img(brief.slug)} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl brightness-75" />
                <img src={img(brief.slug)} alt="" className="kb absolute inset-x-0 top-[30%] w-full object-contain" />
              </>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/55" />
        <div className="absolute inset-x-3 top-3 flex gap-1">
          {frames.map((_, k) => (
            <div key={k} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
              {k < i && <div className="h-full w-full bg-white" />}
              {k === i && <motion.div key={brief.slug + hook + i} className="h-full bg-white" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: dur, ease: "linear" }} />}
            </div>
          ))}
        </div>
        <div className="absolute left-3 top-7 flex items-center gap-2 text-white">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-white p-0.5"><img src="img/logo.png" alt="" className="w-full" /></span>
          <span className="text-[12px] font-semibold">your_creator</span>
          <span className="text-[11px] text-white/70">· for BlogSEO</span>
        </div>
        <AnimatePresence mode="wait">
          {f.kind === "hook" ? (
            <motion.p key={"h" + brief.slug + hook} className="hook-shadow absolute inset-x-5 top-[13%] text-center text-[clamp(1.25rem,2vw,1.6rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <KineticWords text={brief.hooks[hook]} />
            </motion.p>
          ) : f.kind === "card" ? (
            <motion.p key={"c" + brief.slug + i} className="absolute inset-x-6 top-[34%] text-center text-[clamp(1.6rem,2.6vw,2.1rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: EASE }}>
              {f.text}
            </motion.p>
          ) : (
            <motion.p key={"p" + brief.slug + i} className="absolute inset-x-6 bottom-[22%] mx-auto w-fit max-w-[88%] rounded-lg bg-white px-3 py-1.5 text-center text-[15px] font-bold leading-snug text-ink shadow-lg"
              initial={{ opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: EASE }}>
              {f.text}
            </motion.p>
          )}
        </AnimatePresence>
        <div className="absolute bottom-16 right-3 flex flex-col items-center gap-4 text-white">
          <Icon d="M12 21s-7-4.4-9.3-8.6C1 9 3 5 6.6 5c2 0 3.3 1 5.4 3 2.1-2 3.4-3 5.4-3C21 5 23 9 21.3 12.4 19 16.6 12 21 12 21z" />
          <Icon d="M21 12a8 8 0 0 1-11.8 7L4 20.5l1.5-4.9A8 8 0 1 1 21 12z" />
          <Icon d="M22 3 11 14M22 3l-7 19-4-8-8-4 19-7z" />
        </div>
        <p className="absolute bottom-4 left-3 right-14 truncate text-[12px] text-white/90"><b>{brief.short}</b> · link in bio</p>
        <button aria-label="Previous frame" className="absolute inset-y-0 left-0 w-1/3" onClick={() => setI((v) => (v - 1 + n) % n)} />
        <button aria-label="Next frame" className="absolute inset-y-0 right-0 w-2/3" onClick={() => setI((v) => (v + 1) % n)} />
      </div>
    </div>
  );
}

/* ---------- hero ---------- */
function Hero() {
  const [s, setS] = useState(0);
  const brief = BRIEFS[s];
  useEffect(() => {
    const t = setTimeout(() => setS((v) => (v + 1) % BRIEFS.length), DUR * (brief.frames.length + 1) + 900);
    return () => clearTimeout(t);
  }, [s, brief.frames.length]);
  return (
    <section className="hero-glow relative overflow-hidden">
      <div className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(70%_60%_at_70%_40%,#000,transparent)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-[1.15fr_.85fr] md:gap-16 md:px-8 md:pb-24 md:pt-16">
        <div>
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue/25 bg-white px-3 py-1.5 text-[13px] font-semibold text-blue">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" /> A brief machine for the BlogSEO creator team
          </motion.p>
          <h1 className="display mt-6 text-[clamp(2.6rem,6vw,5.4rem)]">
            <KineticWords text="Your blog already" delay={0.1} />
            <br />
            <KineticWords text="wrote" delay={0.3} />
            <KineticWords text="the briefs." delay={0.4} className="serif text-blue" />
          </h1>
          <Reveal delay={0.5} as="p" className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-stone md:text-[18.5px]">
            Your blog has {SITE.articles} articles. Each one already holds a hook, a surprise and a fix. That’s a short video waiting to be filmed. I turned ten of them into briefs your creators could shoot today.
          </Reveal>
          <Reveal delay={0.6} className="mt-8 flex flex-wrap gap-3">
            <a href="#briefs" className="rounded-full bg-blue px-6 py-3.5 text-[16px] font-semibold text-white shadow-[0_12px_30px_-10px_rgba(24,144,255,.8)] transition hover:-translate-y-0.5">Open the ten briefs</a>
            <a href="#monday" className="rounded-full border-2 border-ink/15 bg-white px-6 py-3.5 text-[16px] font-semibold transition hover:border-ink/40">Plan a Monday drop</a>
          </Reveal>
          <Reveal delay={0.7} className="mt-10 grid max-w-[560px] grid-cols-3 gap-3">
            {[[String(SITE.articles), "articles on your blog today"], [SITE.rate, "you pay creators per 1M views"], [SITE.creators, "creators this role will run"]].map(([v, l]) => (
              <div key={l} className="rounded-2xl border border-line bg-white p-3.5 md:p-4">
                <p className="tabnum text-[24px] font-bold tracking-[-0.03em] md:text-[32px]">{v}</p>
                <p className="mt-1 text-[12px] leading-snug text-stone md:text-[13px]">{l}</p>
              </div>
            ))}
          </Reveal>
        </div>
        <motion.div initial={{ opacity: 0, y: 30, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.2 }}>
          <BriefPlayer brief={brief} hook={0} className="w-[270px] md:w-[310px]" />
          <p className="mt-4 text-center text-[13px] text-stone">Storyboard preview of brief {s + 1} of 10: “{brief.short}”. Tap to skip.</p>
        </motion.div>
      </div>
    </section>
  );
}

function Titles() {
  const row = BRIEFS.map((b) => b.title);
  return (
    <section className="border-y border-line bg-white py-6 md:py-8">
      <p className="text-center text-[13px] font-semibold uppercase tracking-[0.14em] text-stone">Ten of your {SITE.articles} articles, already turned into videos below</p>
      <div className="marquee-wrap mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee flex w-max items-center gap-4">
          {[...row, ...row].map((t, i) => (
            <span key={i} className="whitespace-nowrap rounded-full border border-line bg-paper px-4 py-2 text-[14px] font-medium text-ink/80">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- the ten briefs ---------- */
function briefText(b, h) {
  return [
    `BRIEF: ${b.short} (${FORMATS[b.format].label})`,
    `Source: https://www.blogseo.io/blog/${b.slug}`,
    ``,
    `HOOK (0–3s): ${b.hooks[h]}`,
    ...b.beats.map((x) => `${x.t}: ${x.say}  [on screen: ${x.screen}]`),
    `CTA: ${b.cta}`,
    ``,
    `Text on screen: ${b.frames.join(" / ")}`,
    `Other hooks to test: ${b.hooks.filter((_, k) => k !== h).join(" | ")}`,
  ].join("\n");
}

function Briefs() {
  const [s, setS] = useState(0);
  const [h, setH] = useState(0);
  const [copied, setCopied] = useState(false);
  const b = BRIEFS[s];
  const fmt = FORMATS[b.format];
  useEffect(() => { setH(0); setCopied(false); }, [s]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(briefText(b, h)); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* ignore */ }
  };
  return (
    <section id="briefs" className="scroll-mt-16 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Ten briefs, from ten real articles</p>
          <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.6rem)]">Pick an article. Get a brief <span className="serif text-blue">a creator can film tonight.</span></h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-stone">Every point in the script comes from the article itself. The hooks are new. Each brief has four, so four creators can test four openings of the same idea.</p>
        </Reveal>

        <div className="no-bar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          <LayoutGroup>
            {BRIEFS.map((x, k) => (
              <button key={x.slug} onClick={() => setS(k)} className={"relative shrink-0 rounded-full px-4 py-2.5 text-[14px] font-semibold transition " + (k === s ? "text-white" : "bg-white text-ink/75 ring-1 ring-line hover:text-ink")}>
                {k === s && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: FORMATS[x.format].color }} />{x.short}</span>
              </button>
            ))}
          </LayoutGroup>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[340px_1fr] lg:gap-12">
          <div className="lg:sticky lg:top-24">
            <BriefPlayer brief={b} hook={h} className="w-[270px] md:w-[300px]" />
            <p className="mt-4 text-center text-[13px] text-stone">Preview with hook {h + 1} of 4</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.article key={b.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: EASE }}
              className="overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_30px_60px_-40px_rgba(16,22,63,.35)]">
              <div className="flex flex-col gap-4 border-b border-line p-5 sm:flex-row sm:items-center md:p-7">
                <img src={img(b.slug)} alt="" className="h-20 w-36 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold text-white" style={{ background: fmt.color }}>{fmt.label}</span>
                  <a href={`https://www.blogseo.io/blog/${b.slug}`} target="_blank" rel="noreferrer" className="mt-2 block text-[16px] font-semibold leading-snug hover:text-blue">{b.title} ↗</a>
                </div>
              </div>

              <div className="p-5 md:p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className="eyebrow">Hook · 0–3s</p>
                  <button onClick={() => setH((v) => (v + 1) % 4)} className="rounded-full bg-blue/10 px-3.5 py-1.5 text-[13px] font-semibold text-blue transition hover:bg-blue/20">Swap hook ↻ {h + 1}/4</button>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p key={h} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.3 }}
                    className="mt-3 text-[clamp(1.4rem,2.4vw,2rem)] font-bold leading-[1.15] tracking-[-0.03em]">“{b.hooks[h]}”</motion.p>
                </AnimatePresence>

                <div className="mt-7 space-y-3">
                  {b.beats.map((x) => (
                    <div key={x.t} className="grid gap-2 rounded-2xl bg-paper p-4 sm:grid-cols-[72px_1fr]">
                      <p className="tabnum text-[13px] font-bold text-blue">{x.t}</p>
                      <div>
                        <p className="text-[16px] leading-relaxed">{x.say}</p>
                        <p className="mt-1 text-[13px] text-stone">On screen: {x.screen}</p>
                      </div>
                    </div>
                  ))}
                  <div className="grid gap-2 rounded-2xl border-2 border-dashed border-blue/30 p-4 sm:grid-cols-[72px_1fr]">
                    <p className="text-[13px] font-bold text-blue">CTA</p>
                    <p className="text-[16px] leading-relaxed">{b.cta}</p>
                  </div>
                </div>

                <p className="eyebrow mt-7">Text on screen</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {b.frames.map((t) => <span key={t} className="rounded-lg bg-navy px-3 py-1.5 text-[14px] font-semibold text-white">{t}</span>)}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button onClick={copy} className="rounded-full bg-navy px-5 py-3 text-[15px] font-semibold text-white transition hover:-translate-y-0.5">{copied ? "Copied ✓" : "Copy this brief"}</button>
                  <span className="text-[13px] text-stone">Plain text, ready to paste into a creator chat.</span>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------- Monday drop: who films what ---------- */
const VIDEOS = BRIEFS.flatMap((b, bi) => b.hooks.map((_, hi) => ({ bi, hi })));
function Monday() {
  const [n, setN] = useState(20);
  const groups = useMemo(() => {
    const g = Array.from({ length: n }, () => []);
    VIDEOS.forEach((v, k) => g[k % n].push(v));
    return g;
  }, [n]);
  const most = Math.max(...groups.map((g) => g.length));
  const least = Math.min(...groups.map((g) => g.length));
  return (
    <section id="monday" className="scroll-mt-16 bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Monday drop</p>
            <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.4rem)]">Ten briefs × four hooks = <span className="serif text-blue">forty videos a week.</span></h2>
            <p className="mt-5 text-[17px] leading-relaxed text-stone">Every hook goes to a different creator. So next Monday you learn which opening worked for the idea, not just which creator had a good week. Move the slider to see how the work spreads across the team.</p>
            <div className="mt-8 rounded-3xl bg-paper p-5 md:p-6">
              <div className="flex items-baseline justify-between">
                <label htmlFor="n" className="text-[15px] font-semibold">Creators this week</label>
                <span className="tabnum text-[34px] font-bold tracking-[-0.03em] text-blue">{n}</span>
              </div>
              <input id="n" type="range" min="15" max="30" value={n} onChange={(e) => setN(+e.target.value)} className="mt-3 w-full accent-[#1890FF]" />
              <div className="mt-2 flex justify-between text-[12px] text-stone"><span>15</span><span>30</span></div>
              <p className="mt-4 text-[15px] leading-relaxed">Each creator films <b>{least === most ? most : `${least}–${most}`}</b> {most === 1 ? "video" : "videos"} this week, every one a different idea.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <LayoutGroup>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-4">
                {groups.map((g, ci) => (
                  <motion.div layout key={ci} transition={{ duration: 0.5, ease: EASE }} className="rounded-2xl border border-line bg-paper p-3">
                    <p className="text-[12px] font-bold text-stone">Creator {ci + 1}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {g.map((v) => {
                        const br = BRIEFS[v.bi];
                        return (
                          <motion.span layout layoutId={`v${v.bi}-${v.hi}`} key={`${v.bi}-${v.hi}`} title={br.hooks[v.hi]}
                            className="rounded-md px-1.5 py-0.5 text-[11px] font-semibold text-white" style={{ background: FORMATS[br.format].color }}>
                            {br.tag} · H{v.hi + 1}
                          </motion.span>
                        );
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>
            </LayoutGroup>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-stone">
              {Object.values(FORMATS).map((f) => <span key={f.label} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: f.color }} />{f.label}</span>)}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- keep or cut ---------- */
function Rules() {
  const rules = [
    { k: "48 hours", t: "Wait two days, then look.", d: "Compare each video to that creator’s own usual views, not to the whole team. New accounts and big accounts both get a fair test.", c: "#1890FF" },
    { k: "Keep", t: "Above their usual? Feed it.", d: "Write three new hooks on the same idea, send them to three more creators, and test the original as a paid ad.", c: "#00a870" },
    { k: "Cut", t: "Flat three times? Retire it.", d: "If an idea stays below usual with three different hooks, it leaves the brief list. Its article goes back in the queue for a new angle.", c: "#f2552c" },
  ];
  return (
    <section id="rules" className="scroll-mt-16 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Keep or cut</p>
          <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.4rem)]">One simple rule, <span className="serif text-blue">every Friday.</span></h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-stone">You pay per view, so every idea has to earn its spot. This is how I would choose the winners for ads and drop what stops working.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {rules.map((r, i) => (
            <Reveal key={r.k} delay={i * 0.08} className="relative overflow-hidden rounded-[26px] border border-line bg-white p-6 md:p-7">
              <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: r.c }} />
              <p className="text-[13px] font-bold uppercase tracking-[0.12em]" style={{ color: r.c }}>{r.k}</p>
              <h3 className="mt-3 text-[22px] font-bold leading-tight tracking-[-0.02em]">{r.t}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-stone">{r.d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="mt-6 grid gap-3 rounded-[26px] bg-navy p-6 text-white md:grid-cols-5 md:p-8">
          {["Article", "Brief", "4 creators, 4 hooks", "Winner", "Paid ad"].map((s, i) => (
            <div key={s} className="flex items-center gap-3 md:block">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-[14px] font-bold">{i + 1}</span>
              <p className="text-[16px] font-semibold md:mt-3">{s}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- the spider ---------- */
function Mascot() {
  return (
    <section id="mascot" className="scroll-mt-16 overflow-hidden bg-white px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">Found on your blog covers</p>
          <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.4rem)]">Your spider deserves <span className="serif text-blue">screen time.</span></h2>
          <p className="mt-5 text-[17px] leading-relaxed text-stone">Your newer article covers star a little spider in a striped beanie and a red scarf. Right now it lives on the blog. With twenty different creators, it can be the one face every video shares: a sticker in the corner, a sign-off at the end, a guest on green screen.</p>
          <ul className="mt-6 space-y-2.5 text-[16px]">
            {["Same sticker on every creator video", "“The spider says…” as a repeat ending", "A cut-out pack in each Monday brief"].map((t) => (
              <li key={t} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-coral" />{t}</li>
            ))}
          </ul>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {MASCOT.map((s, i) => (
            <Reveal key={s} delay={i * 0.05}>
              <motion.img whileHover={{ scale: 1.04, rotate: i % 2 ? 1.5 : -1.5 }} transition={{ duration: 0.3 }} src={img(s)} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-2xl border border-line object-cover" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- plan ---------- */
function Plan() {
  const weeks = [
    { w: "Week 1", t: "Turn the blog into a brief bank", d: ["Brief the 30 newest articles, four hooks each", "One brief template every creator gets", "A shared sheet: video, hook, creator, views at 48h"] },
    { w: "Week 2", t: "First Monday drop", d: ["Forty videos across the team", "Weekly creator call: show last week’s best hook", "First Friday keep-or-cut"] },
    { w: "Weeks 3–4", t: "Winners become ads", d: ["Best videos tested as Meta and TikTok ads", "New hooks written on every winning idea", "Hire new creators for the formats that work"] },
  ];
  return (
    <section id="plan" className="scroll-mt-16 px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">First 30 days</p>
          <h2 className="h2 mt-3 text-[clamp(2rem,4.4vw,3.4rem)]">What I’d do <span className="serif text-blue">from day one.</span></h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {weeks.map((x, i) => (
            <Reveal key={x.w} delay={i * 0.08} className="rounded-[26px] border border-line bg-white p-6 md:p-7">
              <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-blue">{x.w}</p>
              <h3 className="mt-2 text-[22px] font-bold leading-tight tracking-[-0.02em]">{x.t}</h3>
              <ul className="mt-4 space-y-2.5">
                {x.d.map((d) => <li key={d} className="flex gap-3 text-[16px] leading-relaxed text-stone"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />{d}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="px-5 pb-20 md:px-8">
      <Reveal className="navy-bg relative mx-auto max-w-7xl overflow-hidden rounded-[32px] px-6 py-14 text-center text-white md:py-20">
        <div className="relative">
          <h2 className="h2 mx-auto max-w-3xl text-[clamp(2.2rem,5vw,4rem)]">Built by someone who wants to <span className="serif text-[#8cc8ff]">write these every Monday.</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-white/75">I’m Dhruv Paleja, applying for the Creative Strategist role. I’ve done hands-on SEO for four years, including the Soul Yatri Jyotish site with its free kundali tool, blogs and backlinks. I run Meta and Google ads, make AI UGC ads with Google Flow, and script, film and edit my own videos in Premiere Pro, CapCut and DaVinci. I can join immediately.</p>
          <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <a href="mailto:chindhru@gmail.com?subject=BlogSEO%20creative%20strategist" className="flex-1 rounded-full bg-white py-4 text-[16px] font-semibold text-ink transition hover:-translate-y-0.5">Write to Dhruv</a>
            <a href="https://linkedin.com/in/dhruvpaleja" target="_blank" rel="noreferrer" className="flex-1 rounded-full border-2 border-white/30 py-4 text-[16px] font-semibold transition hover:border-white">LinkedIn</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-white text-stone">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-[14px] md:flex-row md:items-center md:justify-between md:px-8">
        <Logo />
        <p className="max-w-xl">Articles, cover images, logo and numbers from blogseo.io, its sitemap and the Creative Strategist job post, 8 Dec 2026. Hooks, scripts and plan written by Dhruv.</p>
      </div>
      <p className="border-t border-line py-4 text-center text-[12px]">Unsolicited concept by Dhruv Paleja · not BlogSEO’s official site</p>
    </footer>
  );
}

export default function App() {
  useLenis();
  return (
    <>
      <div className="bg-blue py-1.5 text-center text-[12px] font-semibold text-white">Concept by Dhruv Paleja · not BlogSEO’s official site</div>
      <Nav />
      <main>
        <Hero />
        <Titles />
        <Briefs />
        <Monday />
        <Rules />
        <Mascot />
        <Plan />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
