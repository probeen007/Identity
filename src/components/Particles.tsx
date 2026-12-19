// The name, rebuilt from WebGL particles. Raw WebGL (no library): points fly in, assemble into the
// heading's text, tilt in 3D with the pointer and scatter toward the camera under the cursor.
// The real <h1> stays in the DOM for search and screen readers; it fades only once particles are live.
import { useEffect, useRef, type RefObject } from "react";

const VERT = `
attribute vec2 aTarget; attribute vec3 aStart; attribute float aSeed;
uniform vec2 uRes, uMouse; uniform float uTime, uIntro, uSize, uRadius, uTiltX, uTiltY;
varying float vHeat, vAlpha;
void main() {
  float t = clamp((uIntro - aSeed * 0.45) / 0.55, 0.0, 1.0);
  t = 1.0 - pow(1.0 - t, 3.0);
  vec3 p = mix(aStart, vec3(aTarget, 0.0), t);
  p.z += sin(uTime * 1.3 + aSeed * 40.0 + aTarget.x * 0.015) * 5.0;
  vec2 d = p.xy - uMouse; float dist = length(d);
  float f = (1.0 - smoothstep(0.0, uRadius, dist)) * t;
  p.xy += d / (dist + 0.001) * f * uRadius * 0.45;
  p.z += f * 220.0;
  vHeat = f; vAlpha = t * 0.9 + 0.1;
  vec3 c = vec3(p.xy - uRes * 0.5, p.z);
  float cy = cos(uTiltY), sy = sin(uTiltY), cx = cos(uTiltX), sx = sin(uTiltX);
  c = vec3(c.x * cy + c.z * sy, c.y, -c.x * sy + c.z * cy);
  c = vec3(c.x, c.y * cx - c.z * sx, c.y * sx + c.z * cx);
  float s = 1100.0 / (1100.0 - c.z);
  gl_Position = vec4(c.x * s / (uRes.x * 0.5), -c.y * s / (uRes.y * 0.5), 0.0, 1.0);
  gl_PointSize = uSize * s * (1.0 + f);
}`;

const FRAG = `
precision mediump float;
uniform vec3 uInk, uAccent; varying float vHeat, vAlpha;
void main() {
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  gl_FragColor = vec4(mix(uInk, uAccent, smoothstep(0.05, 0.5, vHeat)), vAlpha * smoothstep(0.5, 0.3, r));
}`;

const rgb = (v: string) => v.trim().split(/\s+/).map((n) => Number(n) / 255);

export function Particles({ target, delay = 950 }: { target: RefObject<HTMLElement>; delay?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const h1 = target.current!;
    // Desktop with a mouse only: the effect needs a cursor, and phones keep their main thread free.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine) and (min-width: 768px)").matches) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: true });
    if (!gl) return;

    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const buffers: WebGLBuffer[] = [];
    const attr = (name: string, data: Float32Array, size: number) => {
      const b = gl.createBuffer()!;
      buffers.push(b);
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };

    let count = 0, w = 0, h = 0, gap = 4;
    const dpr = Math.min(devicePixelRatio || 1, 2);

    // Sample the heading's glyphs into points, in canvas (CSS px) space.
    const build = () => {
      buffers.splice(0).forEach((b) => gl.deleteBuffer(b));
      const box = canvas.getBoundingClientRect();
      w = box.width;
      h = box.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);

      const cs = getComputedStyle(h1);
      const size = parseFloat(cs.fontSize);
      gap = Math.max(3, Math.round(size / 40));
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const ctx = off.getContext("2d")!;
      ctx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
      (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing;
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#000";
      const m = ctx.measureText("H");
      const lh = parseFloat(cs.lineHeight) || size;
      const baseline = (lh - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
      h1.querySelectorAll<HTMLElement>(".word").forEach((line) => {
        const r = line.getBoundingClientRect();
        const text = line.textContent ?? "";
        ctx.fillText(cs.textTransform === "uppercase" ? text.toUpperCase() : text, r.left - box.left, r.top - box.top + baseline);
      });

      const px = ctx.getImageData(0, 0, w, h).data;
      const tgt: number[] = [], start: number[] = [], seed: number[] = [];
      for (let y = 0; y < h; y += gap)
        for (let x = 0; x < w; x += gap)
          if (px[(y * w + x) * 4 + 3] > 128) {
            tgt.push(x + (Math.random() - 0.5), y + (Math.random() - 0.5));
            start.push(Math.random() * w, Math.random() * h, -900 + Math.random() * 1300);
            seed.push(Math.random());
          }
      count = seed.length;
      attr("aTarget", new Float32Array(tgt), 2);
      attr("aStart", new Float32Array(start), 3);
      attr("aSeed", new Float32Array(seed), 1);
      gl.uniform2f(u("uRes"), w, h);
      gl.uniform1f(u("uSize"), gap * 0.95 * dpr);
      gl.uniform1f(u("uRadius"), Math.max(90, size * 0.75));
    };

    const colors = () => {
      const s = getComputedStyle(document.documentElement);
      gl.uniform3fv(u("uInk"), rgb(s.getPropertyValue("--ink")));
      gl.uniform3fv(u("uAccent"), rgb(s.getPropertyValue("--accent")));
      // Additive light in the dark: overlapping particles glow. Normal blending on light paper.
      const dark = document.documentElement.classList.contains("dark");
      gl.blendFunc(gl.SRC_ALPHA, dark ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);
    };

    // Pointer, eased each frame. Far away when idle so nothing is disturbed.
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, nx: 0, ny: 0, tnx: 0, tny: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
      mouse.tnx = (e.clientX / innerWidth - 0.5) * 2;
      mouse.tny = (e.clientY / innerHeight - 0.5) * 2;
      if (mouse.x < -9000) (mouse.x = mouse.tx), (mouse.y = mouse.ty);
    };
    const onLeave = () => ((mouse.tx = -9999), (mouse.ty = -9999), (mouse.x = -9999), (mouse.y = -9999));

    let raf = 0, visible = true, t0 = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || !count) return;
      if (!t0) t0 = now;
      mouse.x += (mouse.tx - mouse.x) * 0.15;
      mouse.y += (mouse.ty - mouse.y) * 0.15;
      mouse.nx += (mouse.tnx - mouse.nx) * 0.05;
      mouse.ny += (mouse.tny - mouse.ny) * 0.05;
      gl.uniform1f(u("uTime"), now / 1000);
      gl.uniform1f(u("uIntro"), Math.min((now - t0) / 1900, 1));
      gl.uniform2f(u("uMouse"), mouse.x, mouse.y);
      gl.uniform1f(u("uTiltY"), mouse.nx * 0.22);
      gl.uniform1f(u("uTiltX"), mouse.ny * -0.14);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
    };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    const theme = new MutationObserver(colors);
    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => count && build(), 150);
    });

    const idle = (fn: () => void) => ("requestIdleCallback" in window ? requestIdleCallback(fn, { timeout: 600 }) : setTimeout(fn, 1));
    const startTimer = window.setTimeout(() => idle(async () => {
      await document.fonts.ready;
      build();
      colors();
      h1.classList.add("particles-live");
      canvas.classList.add("is-live");
      io.observe(canvas);
      ro.observe(canvas);
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      raf = requestAnimationFrame(frame);
    }), delay);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(resizeTimer);
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      theme.disconnect();
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      h1.classList.remove("particles-live");
    };
  }, [target, delay]);

  return <canvas ref={canvasRef} aria-hidden className="particles pointer-events-none absolute inset-0 z-20 h-full w-full" />;
}
