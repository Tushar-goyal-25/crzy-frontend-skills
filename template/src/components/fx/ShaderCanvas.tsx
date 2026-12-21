import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

/* A tiny fullscreen-quad WebGL renderer for generated motion surfaces.
   Renders only while on screen and freezes on prefers-reduced-motion. */

const HEADER = `precision highp float;
uniform float u_time; uniform vec2 u_res; uniform vec2 u_mouse; uniform float u_dark;
uniform vec3 u_c1; uniform vec3 u_c2; uniform vec3 u_c3;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.02; a*=.5; } return v; }
vec3 bg(){ return mix(vec3(0.985,0.985,0.99), vec3(0.018,0.018,0.024), u_dark); }
`;

export const SHADERS = {
  aurora: `${HEADER}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res; vec2 p = uv; p.x *= u_res.x / u_res.y;
  float t = u_time * 0.12;
  vec3 col = bg();
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float y = 0.34 + 0.16 * sin(p.x * (1.2 + fi * 0.4) + t * (2.0 + fi) + fbm(p * 1.5 + t + fi) * 2.5) + (u_mouse.y - 0.5) * 0.08;
    float band = exp(-pow((uv.y - y) * (5.0 + fi * 2.0), 2.0));
    float streak = 0.6 + 0.4 * fbm(vec2(p.x * 6.0 + t * 4.0, fi));
    vec3 c = i == 0 ? u_c1 : (i == 1 ? u_c2 : u_c3);
    col += c * band * streak * mix(0.55, 0.9, u_dark);
  }
  col += (hash(gl_FragCoord.xy + u_time) - 0.5) * 0.03;
  gl_FragColor = vec4(col, 1.0);
}`,
  silk: `${HEADER}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y * 2.2;
  float t = u_time * 0.22;
  p += (u_mouse - 0.5) * 0.4;
  for (int i = 1; i < 7; i++) {
    float fi = float(i);
    p.x += 0.55 / fi * sin(fi * 1.7 * p.y + t + 0.3 * fi) + 0.4;
    p.y += 0.55 / fi * cos(fi * 1.3 * p.x + t + 0.3 * fi) - 0.4;
  }
  float f = 0.5 + 0.5 * sin(p.x + p.y);
  float g = 0.5 + 0.5 * cos(p.x - p.y * 0.7);
  vec3 col = mix(u_c1, u_c2, f);
  col = mix(col, u_c3, g * g * 0.7);
  col += pow(f * g, 6.0) * 0.35;
  col = mix(mix(vec3(1.0), col, 0.8), col * (0.55 + 0.6 * f), u_dark);
  float vig = smoothstep(1.25, 0.25, length(uv - 0.5));
  col *= mix(1.0, vig, 0.55 * u_dark);
  gl_FragColor = vec4(col, 1.0);
}`,
  waves: `${HEADER}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res; vec2 p = uv; p.x *= u_res.x / u_res.y;
  float t = u_time * 0.5;
  vec3 col = bg();
  for (int i = 0; i < 14; i++) {
    float fi = float(i) / 14.0;
    float y = 0.5 + (fi - 0.5) * 0.7 + 0.08 * sin(p.x * 3.0 + t + fi * 6.0) + 0.04 * sin(p.x * 7.0 - t * 1.3 + fi * 3.0) + (u_mouse.y - 0.5) * 0.1 * fi;
    float d = abs(uv.y - y);
    float line = smoothstep(0.006, 0.0, d) + smoothstep(0.05, 0.0, d) * 0.12;
    vec3 c = mix(u_c1, u_c3, fi);
    c = mix(c, u_c2, 0.5 + 0.5 * sin(p.x * 2.0 + t + fi * 4.0));
    col += c * line * mix(0.8, 1.0, u_dark);
  }
  gl_FragColor = vec4(col, 1.0);
}`,
  orbs: `${HEADER}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res; vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  float t = u_time * 0.35;
  vec3 col = bg();
  vec2 m = (u_mouse - 0.5) * vec2(u_res.x / u_res.y, 1.0);
  vec2 a = vec2(sin(t) * 0.45, cos(t * 1.3) * 0.25);
  vec2 b = vec2(cos(t * 0.8) * 0.5, sin(t * 0.6) * 0.3);
  vec2 c = mix(vec2(sin(t * 1.7) * 0.3, cos(t * 0.9) * 0.3), m, 0.5);
  col += u_c1 * 0.09 / (length(p - a) + 0.12);
  col += u_c2 * 0.09 / (length(p - b) + 0.12);
  col += u_c3 * 0.07 / (length(p - c) + 0.12);
  col = mix(mix(vec3(1.0), col * 0.7, 0.6), col * 0.55, u_dark);
  float grid = max(smoothstep(0.97, 1.0, fract(uv.x * 24.0)), smoothstep(0.97, 1.0, fract(uv.y * 14.0)));
  col += grid * mix(-0.03, 0.035, u_dark);
  gl_FragColor = vec4(col, 1.0);
}`,
};

export type ShaderName = keyof typeof SHADERS;

const hexToRgb = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`;

export const ShaderCanvas = ({
  shader = "silk",
  colors = ["#ff2424", "#7a0014", "#8a929e"],
  className,
  speed = 1,
}: {
  shader?: ShaderName;
  colors?: [string, string, string];
  className?: string;
  speed?: number;
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const darkRef = useRef(1);
  darkRef.current = resolvedTheme === "light" ? 0 : 1;
  const colorKey = colors.join(",");

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false, alpha: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, SHADERS[shader]));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uTime = u("u_time");
    const uRes = u("u_res");
    const uMouse = u("u_mouse");
    const uDark = u("u_dark");
    const cols = colorKey.split(",").map(hexToRgb);
    gl.uniform3fv(u("u_c1"), cols[0]);
    gl.uniform3fv(u("u_c2"), cols[1]);
    gl.uniform3fv(u("u_c3"), cols[2]);

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let dark = darkRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;
    let last = performance.now();
    let time = Math.random() * 20;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt * speed;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      dark += (darkRef.current - dark) * 0.08;
      gl.uniform1f(uTime, time);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uDark, dark);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (!visible || reduce) draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      last = performance.now();
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [shader, colorKey, speed]);

  return <canvas ref={ref} aria-hidden className={cn("block h-full w-full", className)} />;
};
