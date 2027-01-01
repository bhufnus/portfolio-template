"use client";

import Image from "next/image";
import { Outfit } from "next/font/google";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

const outfit = Outfit({ subsets: ["latin"], weight: ["500", "600"] });

const stack = [
  { name: "Java", src: "/tech/java.svg" },
  { name: "Spring Boot", src: "/tech/spring.svg" },
  { name: "React", src: "/tech/react.svg" },
  { name: "TypeScript", src: "/tech/ts.svg" },
  { name: "Node.js", src: "/tech/nodejs.svg" },
  { name: "Next.js", src: "/tech/nextjs.svg" },
  { name: "MongoDB", src: "/tech/mongodb.svg" },
  { name: "Redis", src: "/tech/redis.svg" },
  { name: "Kafka", src: "/tech/kafka.svg" },
  { name: "AWS", src: "/tech/aws.svg" },
  { name: "Docker", src: "/tech/docker.svg" },
  { name: "Kubernetes", src: "/tech/kubernetes.svg" },
  { name: "Terraform", src: "/tech/terraform.svg" },
  { name: "GitLab", src: "/tech/gitlab.svg" }
] as const;

const AUTO_SPEED = 42;
const STEP_MS = 420;
const IDLE_MS = 10000;

function wrapOffset(value: number, height: number) {
  if (height <= 0) return 0;
  const next = value % height;
  return next < 0 ? next + height : next;
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function fitName(label: HTMLElement, boundEl: HTMLElement) {
  const bound = boundEl.getBoundingClientRect().width;
  if (bound < 24) return;

  let size = 12;
  label.style.fontSize = `${size}px`;

  while (size > 8 && label.scrollWidth > bound + 0.5) {
    size -= 0.25;
    label.style.fontSize = `${size}px`;
  }
}

function StackName({ name }: { name: string }) {
  const labelRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const label = labelRef.current;
    const item = label?.parentElement;
    if (!label || !item) return;

    const run = () => fitName(label, item);
    run();

    const observer = new ResizeObserver(run);
    observer.observe(item);
    void document.fonts?.ready.then(run);

    return () => observer.disconnect();
  }, [name]);

  return (
    <span ref={labelRef} className={`tech-rail-name ${outfit.className}`}>
      {name}
    </span>
  );
}

function StackList({
  hidden = false,
  listRef
}: {
  hidden?: boolean;
  listRef?: RefObject<HTMLUListElement | null>;
}) {
  return (
    <ul className="tech-rail-list" aria-hidden={hidden || undefined} ref={listRef}>
      {stack.map((item) => (
        <li key={`${hidden ? "dup-" : ""}${item.name}`}>
          <Image
            src={item.src}
            alt=""
            title={item.name}
            width={56}
            height={56}
          />
          <StackName name={item.name} />
        </li>
      ))}
    </ul>
  );
}

function ArrowIcon({ up }: { up: boolean }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d={up ? "M3.2 10.2 8 5.4l4.8 4.8" : "M3.2 5.8 8 10.6l4.8-4.8"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function measureStride(list: HTMLUListElement) {
  const items = list.querySelectorAll("li");
  if (items.length >= 2) {
    return items[1].offsetTop - items[0].offsetTop;
  }
  const item = items[0];
  if (!item) return 0;
  const styles = getComputedStyle(list);
  const gap = Number.parseFloat(styles.rowGap || styles.gap || "0") || 0;
  return item.getBoundingClientRect().height + gap;
}

export default function TechToolbar() {
  const listRef = useRef<HTMLUListElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const manualRef = useRef(false);
  const hoverRef = useRef(false);
  const reducedRef = useRef(false);
  const animatingRef = useRef(false);
  const queueRef = useRef<Array<1 | -1>>([]);
  const idleRef = useRef<number>(0);
  const stepFrameRef = useRef(0);
  const [, setManual] = useState(false);

  const applyOffset = () => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateY(${-offsetRef.current}px)`;
    }
  };

  const armIdle = () => {
    window.clearTimeout(idleRef.current);
    idleRef.current = window.setTimeout(() => {
      manualRef.current = false;
      setManual(false);
    }, IDLE_MS);
  };

  const finishStep = (height: number) => {
    offsetRef.current = wrapOffset(offsetRef.current, height);
    applyOffset();
    animatingRef.current = false;
    runQueue();
  };

  const animateTo = (target: number, height: number) => {
    const start = offsetRef.current;
    const started = performance.now();
    animatingRef.current = true;

    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / STEP_MS);
      offsetRef.current = start + (target - start) * easeOutCubic(t);
      applyOffset();

      if (t < 1) {
        stepFrameRef.current = requestAnimationFrame(tick);
        return;
      }

      offsetRef.current = target;
      finishStep(height);
    };

    stepFrameRef.current = requestAnimationFrame(tick);
  };

  const runQueue = () => {
    if (animatingRef.current) return;
    const direction = queueRef.current.shift();
    const list = listRef.current;
    if (!direction || !list) return;

    const stride = measureStride(list);
    const height = list.getBoundingClientRect().height;
    if (stride <= 0 || height <= 0) return;

    if (direction < 0 && offsetRef.current < stride) {
      offsetRef.current += height;
      applyOffset();
    }

    const target = offsetRef.current + direction * stride;
    if (reducedRef.current) {
      offsetRef.current = target;
      finishStep(height);
      return;
    }

    animateTo(target, height);
  };

  const step = (direction: 1 | -1) => {
    manualRef.current = true;
    setManual(true);
    armIdle();
    queueRef.current.push(direction);
    runQueue();
  };

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      reducedRef.current = media.matches;
    };
    syncMotion();
    media.addEventListener("change", syncMotion);

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;
      const list = listRef.current;

      if (
        list &&
        !manualRef.current &&
        !hoverRef.current &&
        !reducedRef.current &&
        !animatingRef.current
      ) {
        const height = list.getBoundingClientRect().height;
        offsetRef.current = wrapOffset(offsetRef.current + AUTO_SPEED * delta, height);
        applyOffset();
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(stepFrameRef.current);
      window.clearTimeout(idleRef.current);
      media.removeEventListener("change", syncMotion);
    };
  }, []);

  return (
    <div
      className="tech-rail"
      aria-label="Tech stack"
      onMouseEnter={() => {
        hoverRef.current = true;
      }}
      onMouseLeave={() => {
        hoverRef.current = false;
      }}
    >
      <button
        type="button"
        className="tech-rail-arrow"
        aria-label="Scroll stack up"
        onClick={() => step(-1)}
      >
        <ArrowIcon up />
      </button>

      <div className="tech-rail-viewport">
        <div className="tech-rail-track" ref={trackRef}>
          <StackList listRef={listRef} />
          <StackList hidden />
        </div>
      </div>

      <button
        type="button"
        className="tech-rail-arrow"
        aria-label="Scroll stack down"
        onClick={() => step(1)}
      >
        <ArrowIcon up={false} />
      </button>
    </div>
  );
}
