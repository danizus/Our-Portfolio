"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, RotateCcw } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Clean 5x5 monospace pixel-matrix font for "AI THAT" / "SHIPS"
const GLYPHS: Record<string, string[]> = {
  A: ["01110", "10001", "11111", "10001", "10001"],
  I: ["11111", "00100", "00100", "00100", "11111"],
  T: ["11111", "00100", "00100", "00100", "00100"],
  H: ["10001", "10001", "11111", "10001", "10001"],
  S: ["01111", "10000", "01110", "00001", "11110"],
  P: ["11110", "10001", "11110", "10000", "10000"],
};

interface LogicalBrick {
  col: number;
  row: number;
  alive: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
}

function buildBrickMatrix(): {
  bricks: LogicalBrick[];
  totalCols: number;
  totalRows: number;
} {
  const lines = ["AI THAT", "SHIPS"];
  const lineWidths = lines.map((line) => {
    let w = 0;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === " ") {
        w += 2;
      } else {
        w += 5;
        if (i < line.length - 1 && line[i + 1] !== " ") {
          w += 1;
        }
      }
    }
    return w;
  });

  const maxCols = Math.max(...lineWidths);
  const rowGap = 2;
  const totalRows = lines.length * 5 + (lines.length - 1) * rowGap;
  const bricks: LogicalBrick[] = [];

  lines.forEach((line, lineIdx) => {
    const startCol = Math.floor((maxCols - lineWidths[lineIdx]) / 2);
    const startRow = lineIdx * (5 + rowGap);
    let cursorCol = startCol;

    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === " ") {
        cursorCol += 2;
        continue;
      }
      const glyph = GLYPHS[ch];
      if (!glyph) continue;

      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          if (glyph[r][c] === "1") {
            bricks.push({
              col: cursorCol + c,
              row: startRow + r,
              alive: true,
            });
          }
        }
      }

      cursorCol += 5;
      if (i < line.length - 1 && line[i + 1] !== " ") {
        cursorCol += 1;
      }
    }
  });

  return { bricks, totalCols: maxCols, totalRows };
}

const MATRIX_TEMPLATE = buildBrickMatrix();
const TOTAL_BRICKS = MATRIX_TEMPLATE.bricks.length;

export function BreakItSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const arenaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sliderTrackRef = useRef<HTMLDivElement>(null);
  const gripRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();

  const [destroyedCount, setDestroyedCount] = useState(0);
  const [hasWon, setHasWon] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [spinTick, setSpinTick] = useState(0);

  const stateRef = useRef({
    width: 800,
    height: 450,
    inView: false,
    started: false,
    won: false,
    resetPauseUntil: 0,
    bricks: MATRIX_TEMPLATE.bricks.map((b) => ({ ...b })),
    destroyed: 0,
    paddleX: 400,
    paddleW: 108,
    paddleH: 11,
    ballX: 446,
    ballY: 360,
    ballVX: 210,
    ballVY: -310,
    ballR: 6.5,
    particles: [] as Particle[],
    keys: { left: false, right: false },
  });

  const computeLayoutMetrics = (w: number, h: number) => {
    const isPhone = w < 520;
    const cellGap = isPhone ? 2 : 2.5;
    const maxGridW = w * (isPhone ? 0.9 : 0.72);
    const maxGridH = h * (isPhone ? 0.34 : 0.44);
    const cellFromW =
      (maxGridW - (MATRIX_TEMPLATE.totalCols - 1) * cellGap) /
      MATRIX_TEMPLATE.totalCols;
    const cellFromH =
      (maxGridH - (MATRIX_TEMPLATE.totalRows - 1) * cellGap) /
      MATRIX_TEMPLATE.totalRows;
    const cellSize = Math.max(5.5, Math.min(13.5, Math.min(cellFromW, cellFromH)));

    const gridW =
      MATRIX_TEMPLATE.totalCols * cellSize +
      (MATRIX_TEMPLATE.totalCols - 1) * cellGap;
    const gridH =
      MATRIX_TEMPLATE.totalRows * cellSize +
      (MATRIX_TEMPLATE.totalRows - 1) * cellGap;

    const offsetX = (w - gridW) / 2;
    const offsetY = Math.max(26, h * (isPhone ? 0.12 : 0.14));
    const paddleY = h - (isPhone ? 28 : 32);
    const paddleW = Math.max(78, Math.min(120, w * (isPhone ? 0.24 : 0.14)));
    const ballR = isPhone ? 5.5 : 6.5;

    return {
      cellSize,
      cellGap,
      offsetX,
      offsetY,
      gridH,
      paddleY,
      paddleW,
      ballR,
    };
  };

  const syncGripPosition = (paddleX: number, width: number) => {
    if (!gripRef.current || width <= 0) return;
    const pct = Math.max(6, Math.min(94, (paddleX / width) * 100));
    gripRef.current.style.left = `${pct.toFixed(2)}%`;
  };

  const resetBallAbovePaddle = useCallback((pauseMs: number) => {
    const s = stateRef.current;
    const m = computeLayoutMetrics(s.width, s.height);
    s.paddleW = m.paddleW;
    s.ballR = m.ballR;
    s.ballX = s.paddleX + (pauseMs === 0 ? s.paddleW * 0.42 : 0);
    s.ballY = m.paddleY - m.ballR - 22;

    const speed = Math.max(280, Math.min(430, Math.min(s.width, s.height) * 0.92));
    const angle = Math.random() * 0.55 - 0.275 + 0.22;
    s.ballVX = Math.sin(angle) * speed;
    s.ballVY = -Math.cos(angle) * speed;
    s.resetPauseUntil = pauseMs > 0 ? performance.now() + pauseMs : 0;
  }, []);

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const renderFrame = useCallback(() => {
    const s = stateRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const m = computeLayoutMetrics(s.width, s.height);
    const halfP = s.paddleW / 2;

    ctx.clearRect(0, 0, s.width, s.height);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, s.width, s.height);

    ctx.fillStyle = "#09090B";
    for (let i = 0; i < s.bricks.length; i++) {
      const b = s.bricks[i];
      if (!b.alive) continue;
      const bx = m.offsetX + b.col * (m.cellSize + m.cellGap);
      const by = m.offsetY + b.row * (m.cellSize + m.cellGap);
      ctx.fillRect(bx, by, m.cellSize, m.cellSize);
    }

    for (let i = 0; i < s.particles.length; i++) {
      const p = s.particles[i];
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.fillStyle = `rgba(9, 9, 11, ${alpha.toFixed(2)})`;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }

    ctx.fillStyle = "#09090B";
    ctx.beginPath();
    ctx.roundRect(s.paddleX - halfP, m.paddleY, s.paddleW, s.paddleH, 4);
    ctx.fill();

    if (!s.won) {
      ctx.beginPath();
      ctx.arc(s.ballX, s.ballY, s.ballR, 0, Math.PI * 2);
      ctx.fillStyle = "#09090B";
      ctx.fill();
    }
  }, []);

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastTimeRef.current = performance.now();

    const step = (now: number) => {
      const s = stateRef.current;
      const dt = Math.min(0.032, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      if (!s.inView) {
        rafRef.current = null;
        return;
      }

      const m = computeLayoutMetrics(s.width, s.height);
      const keySpeed = s.width * 0.72;
      if (s.keys.left) s.paddleX -= keySpeed * dt;
      if (s.keys.right) s.paddleX += keySpeed * dt;
      const halfP = s.paddleW / 2;
      s.paddleX = Math.max(halfP + 10, Math.min(s.width - halfP - 10, s.paddleX));
      if (s.keys.left || s.keys.right) syncGripPosition(s.paddleX, s.width);

      if (s.started && !s.won) {
        if (now >= s.resetPauseUntil) {
          const subSteps = 2;
          const subDt = dt / subSteps;

          for (let stepIdx = 0; stepIdx < subSteps; stepIdx++) {
            s.ballX += s.ballVX * subDt;
            s.ballY += s.ballVY * subDt;

            if (s.ballX - s.ballR < 0) {
              s.ballX = s.ballR;
              s.ballVX = Math.abs(s.ballVX);
            } else if (s.ballX + s.ballR > s.width) {
              s.ballX = s.width - s.ballR;
              s.ballVX = -Math.abs(s.ballVX);
            }

            if (s.ballY - s.ballR < 0) {
              s.ballY = s.ballR;
              s.ballVY = Math.abs(s.ballVY);
            }

            const paddleTop = m.paddleY;
            const paddleBottom = m.paddleY + s.paddleH;
            if (
              s.ballVY > 0 &&
              s.ballY + s.ballR >= paddleTop &&
              s.ballY - s.ballR <= paddleBottom &&
              s.ballX + s.ballR >= s.paddleX - halfP &&
              s.ballX - s.ballR <= s.paddleX + halfP
            ) {
              const hitOffset = Math.max(
                -1,
                Math.min(1, (s.ballX - s.paddleX) / halfP)
              );
              const bounceAngle = hitOffset * (Math.PI / 3);
              const baseSpeed = Math.max(
                290,
                Math.min(480, Math.min(s.width, s.height) * 0.94)
              );
              const currentSpeed = Math.hypot(s.ballVX, s.ballVY);
              const targetSpeed = Math.max(baseSpeed, Math.min(500, currentSpeed));
              s.ballVX = Math.sin(bounceAngle) * targetSpeed;
              s.ballVY = -Math.cos(bounceAngle) * targetSpeed;
              s.ballY = paddleTop - s.ballR - 0.5;
            }

            for (let i = 0; i < s.bricks.length; i++) {
              const b = s.bricks[i];
              if (!b.alive) continue;

              const bx = m.offsetX + b.col * (m.cellSize + m.cellGap);
              const by = m.offsetY + b.row * (m.cellSize + m.cellGap);
              const closestX = Math.max(bx, Math.min(s.ballX, bx + m.cellSize));
              const closestY = Math.max(by, Math.min(s.ballY, by + m.cellSize));
              const distX = s.ballX - closestX;
              const distY = s.ballY - closestY;

              if (distX * distX + distY * distY <= s.ballR * s.ballR) {
                b.alive = false;
                s.destroyed += 1;

                if (Math.abs(distX) > Math.abs(distY)) {
                  s.ballVX = -s.ballVX;
                } else {
                  s.ballVY = -s.ballVY;
                }

                const cx = bx + m.cellSize / 2;
                const cy = by + m.cellSize / 2;
                for (let p = 0; p < 5; p++) {
                  const a = Math.random() * Math.PI * 2;
                  const spd = 45 + Math.random() * 85;
                  s.particles.push({
                    x: cx,
                    y: cy,
                    vx: Math.cos(a) * spd,
                    vy: Math.sin(a) * spd,
                    size: 2.5 + Math.random() * 2,
                    life: 0,
                    maxLife: 0.3,
                  });
                }

                setDestroyedCount(s.destroyed);

                if (s.destroyed >= TOTAL_BRICKS) {
                  s.won = true;
                  setHasWon(true);
                }
                break;
              }
            }

            if (s.ballY - s.ballR > s.height + 6) {
              resetBallAbovePaddle(500);
              break;
            }
          }
        } else {
          s.ballX = s.paddleX;
          s.ballY = m.paddleY - s.ballR - 18;
        }
      }

      for (let i = s.particles.length - 1; i >= 0; i--) {
        const p = s.particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          s.particles.splice(i, 1);
        } else {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }
      }

      renderFrame();

      const needsMoreFrames =
        (s.started && !s.won) || s.particles.length > 0;

      if (needsMoreFrames) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [renderFrame, resetBallAbovePaddle]);

  const resetGame = useCallback(
    (autoLaunch = false) => {
      const s = stateRef.current;
      s.bricks = MATRIX_TEMPLATE.bricks.map((b) => ({ ...b, alive: true }));
      s.destroyed = 0;
      s.won = false;
      s.started = autoLaunch;
      s.particles = [];
      s.paddleX = s.width / 2;
      syncGripPosition(s.paddleX, s.width);
      resetBallAbovePaddle(autoLaunch ? 300 : 0);
      setDestroyedCount(0);
      setHasWon(false);
      setHasStarted(autoLaunch);
      setSpinTick((t) => t + 1);
      renderFrame();
      if (autoLaunch && s.inView) {
        startLoop();
      } else {
        stopLoop();
      }
    },
    [renderFrame, resetBallAbovePaddle, startLoop, stopLoop]
  );

  // Sync canvas HiDPI dimensions from responsive CSS aspect ratio
  useEffect(() => {
    const arena = arenaRef.current;
    const canvas = canvasRef.current;
    if (!arena || !canvas) return;

    const updateSize = () => {
      const rect = arena.getBoundingClientRect();
      const w = Math.max(280, Math.floor(rect.width));
      const h = Math.max(260, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const s = stateRef.current;
      const prevW = s.width || w;
      const ratio = w / prevW;
      s.width = w;
      s.height = h;
      const m = computeLayoutMetrics(w, h);
      s.paddleW = m.paddleW;
      s.ballR = m.ballR;
      s.paddleX = Math.max(
        s.paddleW / 2 + 10,
        Math.min(w - s.paddleW / 2 - 10, s.paddleX * ratio)
      );
      syncGripPosition(s.paddleX, w);

      if (!s.started) {
        s.paddleX = w / 2;
        syncGripPosition(s.paddleX, w);
        s.ballX = s.paddleX + s.paddleW * 0.36;
        s.ballY = m.paddleY - m.ballR - 22;
      } else {
        s.ballX = Math.max(s.ballR, Math.min(w - s.ballR, s.ballX * ratio));
        s.ballY = Math.min(h - 20, s.ballY);
      }
      renderFrame();
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(arena);
    return () => ro.disconnect();
  }, [renderFrame]);

  // Run RAF strictly when visible and active; cancel immediately when off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const s = stateRef.current;
        s.inView = entry.isIntersecting;
        if (s.inView && ((s.started && !s.won) || s.particles.length > 0)) {
          startLoop();
        } else if (!s.inView) {
          stopLoop();
        }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stopLoop();
    };
  }, [startLoop, stopLoop]);

  // Arrow-key controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const s = stateRef.current;
      if (!s.inView || s.won) return;
      if (e.key === "ArrowLeft") {
        s.keys.left = true;
        if (!s.started) {
          s.started = true;
          setHasStarted(true);
        }
        startLoop();
      } else if (e.key === "ArrowRight") {
        s.keys.right = true;
        if (!s.started) {
          s.started = true;
          setHasStarted(true);
        }
        startLoop();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") stateRef.current.keys.left = false;
      if (e.key === "ArrowRight") stateRef.current.keys.right = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [startLoop]);

  const movePaddleFromElement = (
    clientX: number,
    el: HTMLElement | null,
    autoStart: boolean
  ) => {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const norm = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const s = stateRef.current;
    const halfP = s.paddleW / 2;
    s.paddleX = Math.max(
      halfP + 10,
      Math.min(s.width - halfP - 10, norm * s.width)
    );
    syncGripPosition(s.paddleX, s.width);
    if (autoStart && !s.started && !s.won) {
      s.started = true;
      setHasStarted(true);
      startLoop();
    } else if (!s.started) {
      renderFrame();
    }
  };

  const handleTapStart = () => {
    const s = stateRef.current;
    if (!s.started && !s.won) {
      s.started = true;
      setHasStarted(true);
      startLoop();
    }
  };

  return (
    <section
      id="play"
      ref={sectionRef}
      className="relative z-20 w-full bg-[#FAFAFA] text-[#09090B] border-t border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 py-20 md:py-28 lg:py-36">
        {/* Centered Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="flex flex-col items-center text-center mb-10 sm:mb-12 md:mb-16"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A] mb-3">
            INTERACTIVE PLAYGROUND
          </p>
          <h2 className="text-[clamp(2rem,8.5vw,4.5rem)] lg:text-7xl font-black uppercase tracking-tighter leading-none text-[#09090B]">
            BREAK IT IF YOU CAN
          </h2>
        </motion.div>

        {/* Bordered Monochrome Game Arena */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="max-w-4xl mx-auto w-full"
        >
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E5E7EB] overflow-hidden shadow-[0_1px_2px_rgba(9,9,11,0.03)]">
            {/* Top HUD Bar */}
            <div className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#FAFAFA]/60">
              <span className="font-mono text-[10px] sm:text-xs tracking-wider uppercase text-[#71717A] truncate">
                DESTROY ALL {TOTAL_BRICKS} PIXELS TO KEEP SHIPPING
              </span>
              <span className="font-mono text-xs font-medium text-[#52525B] tabular-nums shrink-0">
                {destroyedCount} / {TOTAL_BRICKS}
              </span>
            </div>

            {/* Responsive Aspect-Ratio Canvas Arena: 1/1 Mobile · 4/3 Tablet · 16/9 Desktop */}
            <div
              ref={arenaRef}
              className="relative w-full aspect-square sm:aspect-[4/3] lg:aspect-[16/9] bg-[#FFFFFF]"
            >
              <canvas
                ref={canvasRef}
                onMouseMove={(e) =>
                  movePaddleFromElement(e.clientX, canvasRef.current, true)
                }
                onClick={(e) =>
                  movePaddleFromElement(e.clientX, canvasRef.current, true)
                }
                onTouchStart={(e) => {
                  if (e.touches[0]) {
                    movePaddleFromElement(
                      e.touches[0].clientX,
                      canvasRef.current,
                      true
                    );
                  }
                }}
                onTouchMove={(e) => {
                  if (e.touches[0]) {
                    movePaddleFromElement(
                      e.touches[0].clientX,
                      canvasRef.current,
                      true
                    );
                  }
                }}
                style={{ touchAction: "none" }}
                aria-label="Interactive monochrome breakout game spelling AI THAT SHIPS"
                className="block w-full h-full cursor-ew-resize select-none"
              >
                Interactive monochrome breakout game: destroy all {TOTAL_BRICKS} pixels spelling AI THAT SHIPS.
              </canvas>

              {/* Mobile / Tablet Tap-to-Start Pill Overlay (< lg, before game starts) */}
              <AnimatePresence>
                {!hasStarted && !hasWon && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={handleTapStart}
                    className="lg:hidden absolute inset-0 flex items-center justify-center bg-white/25 pointer-events-auto cursor-pointer"
                  >
                    <button
                      type="button"
                      onClick={handleTapStart}
                      className="px-5 py-2.5 rounded-full bg-[#09090B] text-white font-mono text-xs uppercase tracking-[0.16em] shadow-[0_8px_24px_rgba(9,9,11,0.18)] active:scale-[0.97] transition-transform cursor-pointer"
                    >
                      TAP TO PLAY
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Win State Overlay */}
              <AnimatePresence>
                {hasWon && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="absolute inset-0 bg-[#FFFFFF]/92 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center"
                  >
                    <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#71717A] mb-2">
                      {TOTAL_BRICKS} / {TOTAL_BRICKS} CLEARED
                    </p>
                    <h3 className="text-xl sm:text-3xl font-black uppercase tracking-tight text-[#09090B]">
                      ALL PIXELS CLEARED. READY TO SHIP.
                    </h3>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => resetGame(true)}
                        className="px-5 py-2.5 rounded-md bg-[#09090B] text-[#FFFFFF] font-mono text-xs uppercase tracking-[0.14em] hover:bg-[#27272A] active:scale-[0.98] transition-all cursor-pointer"
                      >
                        Play Again
                      </button>
                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToTarget("#contact");
                        }}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md border border-[#E5E7EB] bg-[#FAFAFA] hover:bg-[#F4F4F5] active:scale-[0.98] text-[#09090B] font-mono text-xs uppercase tracking-[0.14em] transition-all"
                      >
                        <span>Build With Us</span>
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dedicated Mobile / Tablet Thumb-Drag Control Track (< lg) */}
            <div
              ref={sliderTrackRef}
              onTouchStart={(e) => {
                if (e.touches[0]) {
                  movePaddleFromElement(
                    e.touches[0].clientX,
                    sliderTrackRef.current,
                    true
                  );
                }
              }}
              onTouchMove={(e) => {
                if (e.touches[0]) {
                  movePaddleFromElement(
                    e.touches[0].clientX,
                    sliderTrackRef.current,
                    true
                  );
                }
              }}
              onPointerDown={(e) => {
                movePaddleFromElement(e.clientX, sliderTrackRef.current, true);
              }}
              onPointerMove={(e) => {
                if (e.buttons === 1) {
                  movePaddleFromElement(e.clientX, sliderTrackRef.current, true);
                }
              }}
              style={{ touchAction: "none" }}
              className="lg:hidden relative h-14 bg-[#FAFAFA] border-t border-[#E5E7EB] flex items-center justify-center select-none cursor-ew-resize overflow-hidden"
              aria-label="Slide horizontally to move paddle"
            >
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#71717A] pointer-events-none">
                SLIDE HERE TO MOVE PADDLE
              </span>
              {/* Minimal Monochrome Grip Indicator synced to paddle X */}
              <div
                ref={gripRef}
                style={{ left: "50%" }}
                className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-7 rounded-full border border-[#09090B]/20 bg-[#09090B]/[0.05] flex items-center justify-center gap-1"
                aria-hidden="true"
              >
                <span className="w-0.5 h-3 rounded-full bg-[#09090B]/50" />
                <span className="w-0.5 h-3 rounded-full bg-[#09090B]/50" />
                <span className="w-0.5 h-3 rounded-full bg-[#09090B]/50" />
              </div>
            </div>
          </div>

          {/* Bottom Control Strip */}
          <div className="mt-5 flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => resetGame(false)}
              aria-label="Reset game bricks and score"
              className="w-7 h-7 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] hover:border-[#09090B] active:scale-[0.94] text-[#52525B] hover:text-[#09090B] flex items-center justify-center transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09090B]"
            >
              <motion.span
                key={spinTick}
                initial={{ rotate: 0 }}
                animate={{ rotate: spinTick > 0 ? -360 : 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                className="inline-flex"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </motion.span>
            </button>
            <span className="font-mono text-[11px] tracking-wider uppercase text-[#71717A]">
              <span className="hidden lg:inline">MOVE CURSOR OR DRAG TO PLAY</span>
              <span className="lg:hidden">DRAG SLIDER OR CANVAS TO PLAY</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
