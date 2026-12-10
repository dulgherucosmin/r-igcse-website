"use client";

import {
  motion,
  type PanInfo,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { type Cover, covers } from "@/data/covers";

const CARD_WIDTH = 0.42;
const CARD_HEIGHT = CARD_WIDTH * (1448 / 1024);
const AUTOPLAY_MS = 4500;
const MAX_TILT = 14;
const FLING_DISTANCE = 110;
const FLING_VELOCITY = 500;
const SPREAD = 1.04;
// A hovered back card slides outward along its slot offset and grows slightly.
const HOVER_PUSH = 0.35;
const HOVER_SCALE = 1.04;

const SLOTS = [
  { x: 0, y: 0, rotate: 0 },
  { x: -0.27, y: -0.17, rotate: -18 },
  { x: 0.04, y: -0.23, rotate: 12 },
  { x: 0.28, y: -0.08, rotate: 9 },
  { x: 0.25, y: 0.19, rotate: -20 },
  { x: 0.04, y: 0.24, rotate: 10 },
  { x: -0.27, y: 0.19, rotate: -12 },
];

const BACK_SCALE = 0.84;

const toCardPercent = (offset: number, size: number) =>
  `${(offset / size) * 100 - 50}%`;

const driveUrl = (cover: Cover) =>
  `https://drive.google.com/file/d/${cover.driveId}/view`;

function swapIntoFront(order: number[], slot: number) {
  const next = [...order];
  [next[0], next[slot]] = [next[slot], next[0]];
  return next;
}

const sendFrontToBack = (order: number[]) => [...order.slice(1), order[0]];

function CoverImage({ cover }: { cover: Cover }) {
  return (
    <Image
      src={cover.src}
      alt=""
      fill
      draggable={false}
      sizes="(min-width: 768px) 280px, 45vw"
      loading="eager"
      className="pointer-events-none object-cover"
    />
  );
}

function FeaturedCover({
  cover,
  reduceMotion,
  onFling,
}: {
  cover: Cover;
  reduceMotion: boolean;
  onFling: () => void;
}) {
  const dragged = useRef(false);
  const tiltX = useSpring(0, { stiffness: 200, damping: 18 });
  const tiltY = useSpring(0, { stiffness: 200, damping: 18 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const [hovering, setHovering] = useState(false);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.45), transparent 55%)`;

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width;
    const py = (event.clientY - bounds.top) / bounds.height;
    tiltX.set((0.5 - py) * MAX_TILT * 2);
    tiltY.set((px - 0.5) * MAX_TILT * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const reset = () => {
    setHovering(false);
    tiltX.set(0);
    tiltY.set(0);
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (
      Math.abs(info.offset.x) > FLING_DISTANCE ||
      Math.abs(info.velocity.x) > FLING_VELOCITY
    ) {
      onFling();
    }
  };

  return (
    <motion.button
      type="button"
      aria-label={`Open ${cover.subject} (${cover.code}) ${cover.title} by ${cover.author}`}
      className="relative size-full cursor-grab touch-pan-y overflow-hidden rounded-md shadow-xl shadow-black/15 outline-none dark:shadow-2xl dark:shadow-black/60 focus-visible:ring-3 focus-visible:ring-ring active:cursor-grabbing"
      style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
      drag="x"
      dragSnapToOrigin
      dragElastic={0.7}
      whileDrag={{ scale: 1.06, rotate: 4 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      onDragStart={() => {
        dragged.current = true;
      }}
      onDragEnd={handleDragEnd}
      onPointerEnter={() => setHovering(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onClick={() => {
        if (dragged.current) {
          dragged.current = false;
          return;
        }
        window.open(driveUrl(cover), "_blank", "noopener,noreferrer");
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          onFling();
        }
      }}
    >
      <CoverImage cover={cover} />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-overlay"
        style={{ background: glare }}
        initial={false}
        animate={{ opacity: hovering && !reduceMotion ? 1 : 0 }}
      />
    </motion.button>
  );
}

export default function CoverStack() {
  const reduceMotion = useReducedMotion() ?? false;
  const [order, setOrder] = useState(() => covers.map((_, index) => index));
  const [hovered, setHovered] = useState<number | null>(null);
  const [active, setActive] = useState(false);
  const { resolvedTheme } = useTheme();
  const shade =
    resolvedTheme === "light"
      ? { active: 0.03, idle: 0.08 }
      : { active: 0.15, idle: 0.3 };

  useEffect(() => {
    if (reduceMotion || active) return;
    const interval = setInterval(
      () => setOrder((current) => sendFrontToBack(current)),
      AUTOPLAY_MS,
    );
    return () => clearInterval(interval);
  }, [reduceMotion, active]);

  const spread = active && !reduceMotion ? SPREAD : 1;
  const transition = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 200, damping: 26, mass: 0.9 };

  return (
    <section
      aria-label="Featured r/IGCSE resources. Drag or use the arrow keys on the front cover to shuffle, or pick another cover to bring it forward."
      className="mx-auto w-full max-w-[640px] select-none"
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => {
        setActive(false);
        setHovered(null);
      }}
      onFocus={() => setActive(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setActive(false);
        }
      }}
    >
      <div className="relative aspect-square w-full">
        {order.map((coverIndex, slot) => {
          const cover = covers[coverIndex];
          const position = SLOTS[slot];
          const isFeatured = slot === 0;
          const isHovered = hovered === coverIndex && !isFeatured;
          const bringForward = () =>
            setOrder((current) => swapIntoFront(current, slot));

          // The outer layer owns the card's resting position and is the only
          // hover/click target. Hover effects move the inner layer, so the hit
          // area never shifts under the cursor and hover can't flicker.
          return (
            <motion.div
              key={cover.driveId}
              className={
                isFeatured
                  ? "absolute top-1/2 left-1/2"
                  : "absolute top-1/2 left-1/2 cursor-pointer"
              }
              style={{
                width: `${CARD_WIDTH * 100}%`,
                aspectRatio: "1024 / 1448",
                zIndex: isFeatured ? 20 : isHovered ? 15 : slot,
              }}
              initial={false}
              animate={{
                x: toCardPercent(position.x * spread, CARD_WIDTH),
                y: toCardPercent(position.y * spread, CARD_HEIGHT),
                rotate: position.rotate * spread,
                scale: isFeatured ? 1 : BACK_SCALE,
              }}
              transition={transition}
              onPointerEnter={
                isFeatured ? undefined : () => setHovered(coverIndex)
              }
              onPointerLeave={
                isFeatured
                  ? undefined
                  : () =>
                      setHovered((current) =>
                        current === coverIndex ? null : current,
                      )
              }
              onClick={isFeatured ? undefined : bringForward}
            >
              {isFeatured ? (
                <FeaturedCover
                  cover={cover}
                  reduceMotion={reduceMotion}
                  onFling={() =>
                    setOrder((current) => sendFrontToBack(current))
                  }
                />
              ) : (
                <motion.div
                  className="pointer-events-none size-full"
                  initial={false}
                  animate={
                    isHovered && !reduceMotion
                      ? {
                          x: `${position.x * HOVER_PUSH * 100}%`,
                          y: `${position.y * HOVER_PUSH * 100}%`,
                          scale: HOVER_SCALE,
                        }
                      : { x: "0%", y: "0%", scale: 1 }
                  }
                  transition={transition}
                >
                  <button
                    type="button"
                    aria-label={`Bring ${cover.subject} (${cover.code}) ${cover.title} to the front`}
                    className="relative size-full overflow-hidden rounded-md shadow-xl shadow-black/15 outline-none dark:shadow-2xl dark:shadow-black/60 focus-visible:ring-3 focus-visible:ring-ring"
                    onFocus={() => setHovered(coverIndex)}
                    onBlur={() =>
                      setHovered((current) =>
                        current === coverIndex ? null : current,
                      )
                    }
                    onClick={(event) => {
                      // Pointer clicks are handled by the outer hit area; this
                      // only fires for keyboard activation.
                      event.stopPropagation();
                      bringForward();
                    }}
                  >
                    <CoverImage cover={cover} />
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 bg-black"
                      initial={false}
                      animate={{
                        opacity: isHovered
                          ? 0
                          : active
                            ? shade.active
                            : shade.idle,
                      }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  </button>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
