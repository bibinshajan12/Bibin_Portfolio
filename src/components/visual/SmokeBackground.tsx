"use client";

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// FBM-based domain-warped smoke. Subtle, theme-aware, reacts to mouse + scroll.
const FRAG = `
precision highp float;

uniform vec2  u_res;
uniform float u_time;
uniform vec2  u_mouse;     // smoothed pointer, normalized 0..1
uniform vec2  u_mvel;      // pointer velocity (normalized/s)
uniform float u_scroll;    // scroll progress 0..1
uniform float u_svel;      // scroll velocity (normalized)
uniform float u_dark;      // 1.0 dark, 0.0 light
uniform float u_octaves;   // detail level (mobile = fewer)

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.55;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 6; i++) {
    if (float(i) >= u_octaves) break;
    v += amp * noise(p);
    p = rot * p * 2.02;
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = uv;
  p.x *= u_res.x / u_res.y;          // aspect correct

  float t = u_time * 0.035;

  // Pointer influence: gentle pull of the field toward the cursor + velocity drift.
  vec2 m = u_mouse;
  m.x *= u_res.x / u_res.y;
  vec2 toMouse = (p - m);
  float mDist = length(toMouse);
  vec2 mouseShift = u_mvel * 0.6 + normalize(toMouse + 0.001) * (0.04 / (mDist + 0.25));

  // Scroll influence: vertical drift + extra turbulence on fast scroll.
  float scrollDrift = u_scroll * 1.3 + u_svel * 0.4;

  // Domain warp (two-level) for that soft, billowing smoke look.
  vec2 q;
  q.x = fbm(p * 2.2 + vec2(0.0, -scrollDrift) + mouseShift + t);
  q.y = fbm(p * 2.2 + vec2(5.2, 1.3) - scrollDrift * 0.5 + t * 1.2);

  vec2 r;
  r.x = fbm(p * 2.2 + 3.0 * q + vec2(1.7, 9.2) + t * 0.8 + mouseShift);
  r.y = fbm(p * 2.2 + 3.0 * q + vec2(8.3, 2.8) - t * 0.6);

  float density = fbm(p * 2.2 + 3.5 * r + scrollDrift * 0.2);
  density = smoothstep(0.05, 1.05, density);

  // Soft glow that follows the cursor.
  float glow = 0.05 / (mDist * mDist + 0.04);
  glow = clamp(glow, 0.0, 0.6);

  // Theme-aware palette (kept low-contrast / elegant).
  vec3 darkBase  = vec3(0.0, 0.0, 0.0);
  vec3 darkSmoke = vec3(0.07, 0.10, 0.20);
  vec3 darkGlow  = vec3(0.10, 0.34, 0.72);

  vec3 lightBase  = vec3(1.0, 1.0, 1.0);
  vec3 lightSmoke = vec3(0.86, 0.89, 0.95);
  vec3 lightGlow  = vec3(0.62, 0.74, 0.95);

  vec3 base  = mix(lightBase,  darkBase,  u_dark);
  vec3 smoke = mix(lightSmoke, darkSmoke, u_dark);
  vec3 glowC = mix(lightGlow,  darkGlow,  u_dark);

  float intensity = mix(0.55, 0.85, u_dark);
  vec3 col = base;
  col = mix(col, smoke, density * intensity);
  col += glowC * glow * mix(0.18, 0.35, u_dark) * (0.5 + density);

  // Subtle vignette for depth.
  float vig = smoothstep(1.25, 0.35, length(uv - 0.5));
  col = mix(col, base, (1.0 - vig) * 0.35);

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export function SmokeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas: HTMLCanvasElement | null = canvasRef.current;
    if (!canvas) return;
    const cnv = canvas;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    const gl =
      canvas.getContext("webgl", { antialias: false, alpha: false, depth: false }) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    // Fallback: CSS gradient already set on the element; just bail.
    if (!gl) return;
    const ctx: WebGLRenderingContext = gl;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const U = {
      res: gl.getUniformLocation(prog, "u_res"),
      time: gl.getUniformLocation(prog, "u_time"),
      mouse: gl.getUniformLocation(prog, "u_mouse"),
      mvel: gl.getUniformLocation(prog, "u_mvel"),
      scroll: gl.getUniformLocation(prog, "u_scroll"),
      svel: gl.getUniformLocation(prog, "u_svel"),
      dark: gl.getUniformLocation(prog, "u_dark"),
      octaves: gl.getUniformLocation(prog, "u_octaves"),
    };

    // Quality/resolution scaling for performance.
    const renderScale = isMobile ? 0.42 : 0.6;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.5);
    const octaves = isMobile ? 4 : 6;
    gl.uniform1f(U.octaves, octaves);

    let w = 0;
    let h = 0;
    function resize() {
      const cw = Math.max(1, Math.floor(window.innerWidth * dpr * renderScale));
      const ch = Math.max(1, Math.floor(window.innerHeight * dpr * renderScale));
      if (cw === w && ch === h) return;
      w = cw;
      h = ch;
      cnv.width = w;
      cnv.height = h;
      ctx.viewport(0, 0, w, h);
      ctx.uniform2f(U.res, w, h);
    }
    resize();

    // Pointer + scroll state (smoothed).
    const target = { x: 0.5, y: 0.5 };
    const mouse = { x: 0.5, y: 0.5 };
    const vel = { x: 0, y: 0 };
    let lastScroll = window.scrollY;
    let scrollVel = 0;

    function onPointer(e: PointerEvent) {
      target.x = e.clientX / window.innerWidth;
      target.y = 1 - e.clientY / window.innerHeight;
    }
    function onTouch(e: TouchEvent) {
      if (!e.touches[0]) return;
      target.x = e.touches[0].clientX / window.innerWidth;
      target.y = 1 - e.touches[0].clientY / window.innerHeight;
    }

    let isDark = document.documentElement.classList.contains("dark");
    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("resize", resize);

    let raf = 0;
    let running = true;
    const start = performance.now();

    function frame(now: number) {
      if (!running) return;
      const t = (now - start) / 1000;

      // Smooth pointer toward target; derive velocity.
      const ease = 0.06;
      const nx = mouse.x + (target.x - mouse.x) * ease;
      const ny = mouse.y + (target.y - mouse.y) * ease;
      vel.x = vel.x * 0.85 + (nx - mouse.x) * 6.0;
      vel.y = vel.y * 0.85 + (ny - mouse.y) * 6.0;
      mouse.x = nx;
      mouse.y = ny;

      // Scroll progress + velocity.
      const sy = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, sy / max);
      const rawVel = (sy - lastScroll) / window.innerHeight;
      lastScroll = sy;
      scrollVel = scrollVel * 0.9 + rawVel * 0.1;

      ctx.uniform1f(U.time, t);
      ctx.uniform2f(U.mouse, mouse.x, mouse.y);
      ctx.uniform2f(U.mvel, vel.x, vel.y);
      ctx.uniform1f(U.scroll, progress);
      ctx.uniform1f(U.svel, scrollVel);
      ctx.uniform1f(U.dark, isDark ? 1 : 0);
      ctx.drawArrays(ctx.TRIANGLES, 0, 3);

      raf = requestAnimationFrame(frame);
    }

    // In reduced-motion mode, render a single static frame.
    if (reduce) {
      gl.uniform1f(U.time, 0);
      gl.uniform2f(U.mouse, 0.5, 0.5);
      gl.uniform2f(U.mvel, 0, 0);
      gl.uniform1f(U.scroll, 0);
      gl.uniform1f(U.svel, 0);
      gl.uniform1f(U.dark, isDark ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else {
      raf = requestAnimationFrame(frame);
    }

    function onVisibility() {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduce && !running) {
        running = true;
        lastScroll = window.scrollY;
        raf = requestAnimationFrame(frame);
      }
    }
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      themeObserver.disconnect();
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-background"
    >
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />
    </div>
  );
}
