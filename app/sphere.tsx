"use client";
import { useEffect, useRef } from "react";
import { Vector3, Euler, Matrix4 } from "three";
export default function Sphere() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!,
      motion = matchMedia("(prefers-reduced-motion: reduce)");
    const points: Vector3[] = [];
    let seed = 11;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    for (let i = 0; i < 125; i++) {
      const a = Math.PI * (i / 125 - 0.5),
        r = Math.cos(a);
      for (let j = 0; j < 210 * r; j++) {
        const b = (j * 2 * Math.PI) / Math.ceil(210 * r),
          wave = Math.sin(3 * b + 4 * a) * r,
          rad = r * (1 + 0.105 * wave + 0.055 * Math.cos(5 * b - 3 * a) * r);
        const p = new Vector3(
          rad * Math.cos(b),
          Math.sin(a) + 0.19 * wave * r,
          rad * Math.sin(b),
        );
        points.push(p);
        if (random() < 0.095)
          points.push(p.clone().multiplyScalar(1 + random() ** 2 * 0.32));
      }
    }
    let x = 0,
      y = 0,
      dx = 0,
      dy = 0,
      time = 0,
      id = 0,
      last = 0,
      visible = false;
    const matrix = new Matrix4(),
      v = new Vector3();
    function render(now: number) {
      if (!visible) return;
      if (!motion.matches) id = requestAnimationFrame(render);
      if (now - last < 33 && !motion.matches) return;
      time += motion.matches ? 0 : Math.min(60, now - last) * 0.00009;
      last = now;
      x += (dx - x) * 0.075;
      y += (dy - y) * 0.075;
      matrix.makeRotationFromEuler(
        new Euler(0.24 + y, 0.35 + time + x, -0.42, "ZXY"),
      );
      ctx.clearRect(0, 0, 1200, 1200);
      ctx.fillStyle = "#101010";
      for (const p of points) {
        v.copy(p).applyMatrix4(matrix);
        const size = 3.35 + 1.25 * v.z;
        ctx.globalAlpha = 0.57 + 0.39 * v.z;
        ctx.fillRect(600 + 448 * v.x, 600 + 448 * v.y, size, size);
      }
    }
    canvas.onpointermove = (e) => {
      const b = canvas.getBoundingClientRect();
      dx = ((e.clientX - b.left) / b.width - 0.5) * 1.2;
      dy = (0.5 - (e.clientY - b.top) / b.height) * 0.9;
    };
    canvas.onpointerleave = () => {
      dx = dy = 0;
    };
    function start() {
      cancelAnimationFrame(id);
      render(performance.now());
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    observer.observe(canvas);
    motion.addEventListener("change", start);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(id);
      motion.removeEventListener("change", start);
    };
  }, []);
  return (
    <canvas ref={ref} width="1200" height="1200" aria-hidden className="orb" />
  );
}
