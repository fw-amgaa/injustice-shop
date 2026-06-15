import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
  type MotionValue,
} from "motion/react";
import {
  CHARACTER_CARDS,
  CURRENCY_PRODUCTS,
  FEATURED_CARDS,
  formatPrice,
  formatStat,
  type CharacterCard,
} from "~/data/catalog";

/* ============================================================
   THE CRUCIBLE — GOD-FORGE hero.
   Asymmetric engraved headline + side-index · the featured
   card suspended in the forge (float / tilt / heat-haze /
   rising sparks / crucible glow) · draggable weapon-rack rail.
   ============================================================ */

/* Deterministic spark field (SSR-safe; seeded + rounded). */
const r2 = (n: number) => Math.round(n * 100) / 100;
const SPARKS = Array.from({ length: 30 }, (_, i) => {
  const rnd = (n: number) => {
    const x = Math.sin((i + 1) * n * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    left: r2(rnd(1) * 100),
    drift: r2((rnd(2) - 0.5) * 50),
    delay: r2(rnd(3) * 5),
    dur: r2(3 + rnd(4) * 4),
    size: r2(1 + rnd(5) * 2),
    warm: rnd(6) > 0.4,
  };
});

export function Hero() {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);

  // Mouse parallax (weighty springs)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 50, damping: 20, mass: 0.8 });

  React.useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mx.set((e.clientX - cx) / cx);
      my.set((e.clientY - cy) / cy);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, reduce]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentFade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const tiltX = useTransform(sy, [-1, 1], [7, -7]);
  const tiltY = useTransform(sx, [-1, 1], [-9, 9]);
  const glowX = useTransform(sx, [-1, 1], [-24, 24]);

  return (
    <section
      ref={ref}
      className="grain-warm relative isolate min-h-[100svh] overflow-hidden"
    >
      <ForgeBackdrop glowX={glowX} glowY={glowY} reduce={!!reduce} />

      <motion.div
        style={{ y: contentY, opacity: contentFade }}
        className="relative z-10 mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-44 pt-28 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pt-32"
      >
        <HeroCopy reduce={!!reduce} />
        <SuspendedCard tiltX={tiltX} tiltY={tiltY} reduce={!!reduce} />
      </motion.div>

      {/* Bottom: molten tap-line + weapon rack */}
      <WeaponRack />

      {/* Fade base into the page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-24 bg-gradient-to-t from-forge-black to-transparent" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Backdrop: forge-pit glow, crucible mouth, rising sparks, heat-haze  */
/* ------------------------------------------------------------------ */
function ForgeBackdrop({
  glowX,
  glowY,
  reduce,
}: {
  glowX: MotionValue<number>;
  glowY: MotionValue<number>;
  reduce: boolean;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* deep warm base */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_120%,#241108_0%,#140b07_38%,#0a0807_70%)]" />

      {/* crucible mouth — warm glow behind the featured card (right side) */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute right-[8%] top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full"
      >
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(242,100,27,0.22)_0%,rgba(201,162,75,0.12)_35%,transparent_68%)] blur-2xl animate-ember" />
      </motion.div>

      {/* forge-pit glow rising from the bottom */}
      <motion.div
        style={{ y: glowY }}
        className="absolute -bottom-40 left-1/2 h-96 w-[80%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle,rgba(242,100,27,0.18)_0%,rgba(110,26,14,0.1)_40%,transparent_72%)] blur-3xl"
      />

      {/* hammered metal texture floor */}
      <div className="tex-hammered absolute inset-x-0 bottom-0 h-1/3 opacity-30 [mask-image:linear-gradient(to_top,black,transparent)]" />

      {/* rising sparks */}
      {!reduce && (
        <div className="absolute inset-0">
          {SPARKS.map((s, i) => (
            <span
              key={i}
              className="animate-spark absolute bottom-24 rounded-full"
              style={
                {
                  left: `${s.left}%`,
                  width: s.size,
                  height: s.size,
                  background: s.warm ? "#f7a53b" : "#c23a12",
                  boxShadow: `0 0 ${s.size * 4}px ${
                    s.warm ? "rgba(247,165,59,0.9)" : "rgba(194,58,18,0.9)"
                  }`,
                  ["--spark-x" as string]: `${s.drift}px`,
                  animationDelay: `${s.delay}s`,
                  animationDuration: `${s.dur}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* heat-haze near the base */}
      <div className="animate-haze absolute inset-x-0 bottom-28 h-40 bg-[linear-gradient(to_top,rgba(242,100,27,0.05),transparent)]" />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_40%,transparent_55%,rgba(0,0,0,0.6)_100%)]" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Left column — engraved headline, side-index, CTAs, proof marks      */
/* ------------------------------------------------------------------ */
function HeroCopy({ reduce }: { reduce: boolean }) {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.2, 0.9, 0.25, 1] as const },
    },
  };

  return (
    <div className="relative flex">
      {/* vertical side-index */}
      <div className="mr-6 hidden flex-col items-center sm:flex">
        <span className="font-mono text-xs tracking-[0.3em] text-brass">
          I / 01
        </span>
        <span className="my-3 w-px flex-1 bg-gradient-to-b from-bronze/60 via-ash-iron to-transparent" />
        <span className="font-mono text-[0.6rem] [writing-mode:vertical-rl] tracking-[0.4em] text-muted">
          THE&nbsp;DIVINE&nbsp;SMITHY
        </span>
      </div>

      <motion.div variants={container} initial="hidden" animate="show">
        <motion.p variants={item} className="kicker-forge mb-5">
          Injustice : Gods Among Us — Mobile
        </motion.p>

        <motion.h1
          variants={item}
          className="font-engrave text-6xl font-extrabold leading-[0.92] tracking-tight sm:text-7xl lg:text-8xl"
        >
          <span className="engrave block">ARM THE</span>
          <span className={`text-molten block ${reduce ? "" : "animate-cool"}`}>
            PANTHEON
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-md text-base leading-relaxed text-bone/85 sm:text-lg"
        >
          Elite character cards, mountains of currency, and end-game gear —
          <span className="text-parchment"> forged to order</span> and delivered
          fast. The arena does not forgive an under-built roster.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <SparkButton variant="gold" href="/#cards">
            Claim Your Arsenal
          </SparkButton>
          <SparkButton variant="steel" href="/#deals">
            Enter the Armory
          </SparkButton>
        </motion.div>

        {/* proof-mark stat strip */}
        <motion.div
          variants={item}
          className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-4"
        >
          {[
            { value: "12,400+", label: "Orders Forged" },
            { value: "4.9 / 5", label: "Smith Rating" },
            { value: "< 10 min", label: "Avg. Delivery" },
          ].map((s, i) => (
            <React.Fragment key={s.label}>
              {i > 0 && <span className="h-9 w-px bg-ash-iron/70" />}
              <div>
                <div className="font-engrave text-2xl font-bold text-bone">
                  {s.value}
                </div>
                <div className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                  {s.label}
                </div>
              </div>
            </React.Fragment>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Right column — featured card suspended in the forge                 */
/* ------------------------------------------------------------------ */
function SuspendedCard({
  tiltX,
  tiltY,
  reduce,
}: {
  tiltX: MotionValue<number>;
  tiltY: MotionValue<number>;
  reduce: boolean;
}) {
  const cards = FEATURED_CARDS;
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % cards.length),
      4600,
    );
    return () => window.clearInterval(id);
  }, [cards.length]);

  const card = cards[index];

  return (
    <div className="relative mx-auto w-full max-w-sm [perspective:1500px]">
      {/* anvil / pedestal molten pool */}
      <div className="absolute -bottom-6 left-1/2 h-10 w-3/4 -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle,rgba(242,100,27,0.4),transparent_70%)] blur-md animate-ember" />

      <motion.div
        style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY }}
        className="relative [transform-style:preserve-3d]"
      >
        <div className={reduce ? "" : "animate-float"}>
          <AnimatePresence mode="wait">
            <motion.div
              key={card.id}
              initial={{
                opacity: 0,
                y: 18,
                filter: "brightness(2.6) blur(3px)",
              }}
              animate={{ opacity: 1, y: 0, filter: "brightness(1) blur(0px)" }}
              exit={{ opacity: 0, y: -14, filter: "brightness(0.3)" }}
              transition={{ duration: 0.55, ease: [0.2, 0.9, 0.25, 1] }}
            >
              <FeaturedForgedCard card={card} />
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* now-forging caption + selectors */}
      <div className="mt-7 flex items-center justify-between">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted">
          Now forging //{" "}
          <span className="text-brass">
            {card.version} {card.name}
          </span>
        </span>
        <div className="flex gap-1.5">
          {cards.map((c, i) => (
            <button
              key={c.id}
              aria-label={`Show ${c.version} ${c.name}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-6 bg-gradient-to-r from-bronze to-gold"
                  : "w-1.5 bg-ash-iron hover:bg-steel"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function FeaturedForgedCard({ card }: { card: CharacterCard }) {
  return (
    <div className="forge-plate group relative p-3">
      {/* heat edge */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent" />

      {/* corner rivets */}
      <span className="rivet absolute left-2.5 top-2.5" />
      <span className="rivet absolute right-2.5 top-2.5" />
      <span className="rivet absolute bottom-2.5 left-2.5" />
      <span className="rivet absolute bottom-2.5 right-2.5" />

      {card.isNew && (
        <div className="absolute -left-1 top-6 z-20 bg-gradient-to-r from-ember to-orange px-3 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.2em] text-forge-black shadow-[0_0_18px_rgba(242,100,27,0.6)]">
          New Forge
        </div>
      )}

      {/* art window */}
      <div className="relative mx-1 mt-1 overflow-hidden rounded-sm border border-ash-iron">
        <img
          src={card.image}
          alt={`${card.version} ${card.name}`}
          className="aspect-square w-full object-cover"
          loading="eager"
        />
        <div className="proof-stamp absolute right-2 top-2 h-14 w-14 text-[0.42rem] leading-tight">
          <div>
            ★{card.star.count}
            <br />
            LVL{card.charLevel}
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-forge-black/70 via-transparent to-transparent" />
      </div>

      {/* nameplate */}
      <div className="nameplate mx-1 mt-3 px-4 py-2.5 text-center">
        <div className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-ash">
          {card.version}
        </div>
        <div className="bronze-leaf font-engrave text-2xl font-bold">
          {card.name}
        </div>
      </div>

      <p className="mx-1 mt-2 line-clamp-2 px-1 text-center text-xs text-bone/70">
        {card.tagline}
      </p>

      {/* gauge stats */}
      <div className="mx-1 mt-3 grid grid-cols-2 gap-2">
        <Gauge label="PWR" value={formatStat(card.power)} pct={70} />
        <Gauge label="HP" value={formatStat(card.health)} pct={90} />
      </div>

      {/* price + cta */}
      <div className="mx-1 mt-4 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="nameplate px-3 py-1 font-engrave text-lg font-bold gold-leaf text-gold">
            {formatPrice(card.price)}
          </span>
          {card.compareAt && (
            <span className="font-mono text-xs text-muted line-through">
              {formatPrice(card.compareAt)}
            </span>
          )}
        </div>
        <button type="button" className="btn-forge-gold px-5 py-2 text-xs">
          Forge
        </button>
      </div>
    </div>
  );
}

function Gauge({
  label,
  value,
  pct,
}: {
  label: string;
  value: string;
  pct: number;
}) {
  return (
    <div className="rounded-sm border border-ash-iron/70 bg-forge-black/50 px-2.5 py-1.5">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[0.6rem] tracking-widest text-ash">
          {label}
        </span>
        <span className="font-mono text-xs text-parchment">{value}</span>
      </div>
      <div className="mt-1 h-1 overflow-hidden rounded-full bg-ash-iron/60">
        <div
          className="h-full bg-gradient-to-r from-ember to-straw"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bottom — draggable weapon-rack rail                                  */
/* ------------------------------------------------------------------ */
function WeaponRack() {
  const ref = useDragScroll();

  const items = React.useMemo(
    () => [
      ...CHARACTER_CARDS.map((c) => ({
        id: c.id,
        image: c.image,
        name: c.name,
        sub: c.version,
        price: c.price,
      })),
      ...CURRENCY_PRODUCTS.map((c) => ({
        id: c.id,
        image: c.image,
        name: c.name,
        sub: c.amount,
        price: c.price,
      })),
    ],
    [],
  );

  return (
    <div className="absolute inset-x-0 bottom-0 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-center gap-4">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.26em] text-brass">
            The Armory Rack
          </span>
          <div className="molten-line animate-molten flex-1" />
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
            drag →
          </span>
        </div>
      </div>

      <div
        ref={ref}
        className="hide-scrollbar flex cursor-grab gap-3 overflow-x-auto px-4 pb-5 sm:px-6 lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((it) => (
          <RackPlate key={it.id} item={it} />
        ))}
      </div>
    </div>
  );
}

function RackPlate({
  item,
}: {
  item: { id: string; image: string; name: string; sub: string; price: number };
}) {
  return (
    <a
      href="/#cards"
      draggable={false}
      className="group forge-plate relative flex w-40 shrink-0 select-none items-center gap-2.5 p-2.5 transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <img
        src={item.image}
        alt={item.name}
        draggable={false}
        className="h-12 w-12 shrink-0 rounded-sm border border-ash-iron object-cover"
      />
      <div className="min-w-0">
        <div className="truncate font-engrave text-sm font-bold text-parchment">
          {item.name}
        </div>
        <div className="truncate font-mono text-[0.58rem] uppercase tracking-wider text-muted">
          {item.sub}
        </div>
        <div className="gold-leaf font-engrave text-sm font-bold">
          {formatPrice(item.price)}
        </div>
      </div>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */
function useDragScroll() {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let down = false;
    let startX = 0;
    let startScroll = 0;
    let moved = false;
    const onDown = (e: PointerEvent) => {
      down = true;
      moved = false;
      startX = e.pageX;
      startScroll = el.scrollLeft;
      el.classList.add("cursor-grabbing");
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startScroll - dx;
    };
    const onUp = () => {
      down = false;
      el.classList.remove("cursor-grabbing");
    };
    // Prevent click navigation after a drag
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, []);
  return ref;
}

function SparkButton({
  variant,
  href,
  children,
}: {
  variant: "gold" | "steel";
  href: string;
  children: React.ReactNode;
}) {
  const [sparks, setSparks] = React.useState<
    { id: number; x: number; delay: number }[]
  >([]);

  const burst = () => {
    const batch = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.round((Math.random() - 0.5) * 90),
      delay: Math.random() * 0.16,
    }));
    setSparks((s) => [...s, ...batch]);
    window.setTimeout(() => setSparks((s) => s.slice(batch.length)), 950);
  };

  return (
    <span className="relative inline-block">
      <a
        href={href}
        onClick={burst}
        className={variant === "gold" ? "btn-forge-gold" : "btn-forge"}
      >
        {children}
      </a>
      <span className="pointer-events-none absolute inset-x-0 top-1/2 flex justify-center">
        {sparks.map((s) => (
          <span
            key={s.id}
            className="absolute h-1 w-1 rounded-full bg-straw"
            style={
              {
                boxShadow: "0 0 6px rgba(247,165,59,0.9)",
                ["--spark-x" as string]: `${s.x}px`,
                animation: `spark-rise 0.85s ease-out ${s.delay}s both`,
              } as React.CSSProperties
            }
          />
        ))}
      </span>
    </span>
  );
}
