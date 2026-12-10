"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { TextLink } from "@/components/text-link";
import { Badge } from "@/components/ui/badge";
import {
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import type { TimelineEvent } from "@/data/timeline";
import { formatTimelineDate, sortTimeline } from "@/lib/timeline";
import { timelineIcons } from "@/lib/timeline-icons";
import { cn } from "@/lib/utils";

const HEAD_LENGTH = 14;

const LINE_INSET = 16;

function TimelineItem({
  event,
  shown,
  index,
}: {
  event: TimelineEvent;
  shown: boolean;
  index: number;
}) {
  const Icon = timelineIcons[event.icon];
  const leftSide = index % 2 === 0;

  return (
    <li className="relative z-10 grid grid-cols-[2.25rem_minmax(0,1fr)] items-start gap-x-4 lg:grid-cols-[minmax(0,1fr)_2.25rem_minmax(0,1fr)]">
      <ItemMedia
        variant="icon"
        className={cn(
          "col-start-1 row-start-1 size-9 rounded-full bg-secondary ring-4 ring-background transition-[color,box-shadow] duration-500 lg:col-start-2",
          shown
            ? "text-brand shadow-[0_0_0_1px_var(--primary),0_0_18px_-2px_var(--primary)]"
            : "text-muted-foreground",
        )}
      >
        <Icon
          aria-hidden="true"
          className={cn(
            "size-5 transition-[filter,opacity] duration-500",
            !shown && "opacity-50 grayscale",
          )}
        />
      </ItemMedia>
      <motion.div
        className={cn(
          "row-start-1 min-w-0",
          leftSide
            ? "col-start-2 lg:col-start-1"
            : "col-start-2 lg:col-start-3",
        )}
        initial={false}
        animate={shown ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 12 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <ItemContent className={cn(leftSide && "lg:items-end")}>
          <Badge variant="secondary">
            <time dateTime={event.date}>
              {formatTimelineDate(event.date)}
            </time>
          </Badge>
          <ItemTitle
            className={cn(
              "mt-1 text-lg font-semibold",
              leftSide && "lg:text-right",
            )}
          >
            {event.title}
          </ItemTitle>
          <ItemDescription
            className={cn(
              "line-clamp-none text-base",
              leftSide && "lg:self-stretch lg:text-right",
            )}
          >
            {event.body}
          </ItemDescription>
          {event.link && (
            <TextLink href={event.link.href} className="mt-1 text-sm">
              {event.link.label}
            </TextLink>
          )}
        </ItemContent>
      </motion.div>
    </li>
  );
}

export default function Timeline({ events }: { events: TimelineEvent[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const id = useId();
  const fillId = `${id}-fill`;
  const headId = `${id}-head`;
  const maskId = `${id}-mask`;

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4,
  });
  const fillHeight = useTransform(progress, (value) =>
    reduceMotion ? 100 : Math.min(100, Math.max(0, value * 100)),
  );
  const headY = useTransform(fillHeight, (value) => value - HEAD_LENGTH);
  const headOpacity = useTransform(fillHeight, (value) =>
    reduceMotion || value <= 0 || value >= 100 ? 0 : 1,
  );

  const [thresholds, setThresholds] = useState<number[]>([]);
  const [litCount, setLitCount] = useState(0);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const listTop = list.getBoundingClientRect().top;
      const lineLength = list.offsetHeight - LINE_INSET * 2;
      const icons = list.querySelectorAll<HTMLElement>(
        "[data-slot=item-media]",
      );
      setThresholds(
        Array.from(icons, (icon) => {
          const box = icon.getBoundingClientRect();
          const center = box.top + box.height / 2 - listTop - LINE_INSET;
          return (center / lineLength) * 100;
        }),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  const countLit = (fill: number) =>
    fill <= 0 ? 0 : thresholds.filter((threshold) => fill >= threshold).length;

  useMotionValueEvent(fillHeight, "change", (fill) => {
    const next = countLit(fill);
    setLitCount((current) => (current === next ? current : next));
  });

  useEffect(() => {
    setLitCount(countLit(fillHeight.get()));
  });

  return (
    <ol ref={listRef} className="relative max-w-2xl space-y-2">
      <svg
        aria-hidden="true"
        viewBox="0 0 4 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-4 left-4 h-[calc(100%-2rem)] w-1 overflow-visible lg:left-1/2 lg:-translate-x-1/2"
      >
        <defs>
          <linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--primary)" />
          </linearGradient>
          <linearGradient id={headId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--highlight)" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--highlight)" />
          </linearGradient>
          <mask id={maskId}>
            <line
              x1="2"
              y1="0"
              x2="2"
              y2="100"
              stroke="white"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </mask>
        </defs>
        <line
          x1="2"
          y1="0"
          x2="2"
          y2="100"
          stroke="var(--border)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        <g mask={`url(#${maskId})`}>
          <motion.rect
            x="0"
            y="0"
            width="4"
            height={fillHeight}
            fill={`url(#${fillId})`}
          />
          <motion.rect
            x="0"
            y={headY}
            width="4"
            height={HEAD_LENGTH}
            fill={`url(#${headId})`}
            style={{ opacity: headOpacity }}
          />
        </g>
      </svg>
      {sortTimeline(events).map((event, index) => (
        <TimelineItem
          key={event.title}
          event={event}
          shown={reduceMotion || index < litCount}
          index={index}
        />
      ))}
    </ol>
  );
}
