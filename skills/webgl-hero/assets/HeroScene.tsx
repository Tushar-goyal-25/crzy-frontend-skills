import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const orbVertex = /* glsl */ `
uniform float uTime;
uniform float uEnergy;
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
${NOISE}
float field(vec3 p){
  float n = snoise(p * 0.85 + vec3(0.0, uTime * 0.16, uTime * 0.1));
  float n2 = snoise(p * 2.1 - vec3(uTime * 0.22)) * 0.28;
  return (n + n2) * (0.26 + uEnergy * 0.18);
}
vec3 displace(vec3 p){ vec3 d = normalize(p); return p + d * field(p); }
void main(){
  vec3 p = position;
  vec3 n = normalize(normal);
  vec3 t = normalize(cross(n, abs(n.y) > 0.99 ? vec3(1.,0.,0.) : vec3(0.,1.,0.)));
  vec3 b = normalize(cross(n, t));
  float e = 0.01;
  vec3 dp = displace(p);
  vec3 dt = displace(p + t * e);
  vec3 db = displace(p + b * e);
  vec3 dn = normalize(cross(dt - dp, db - dp));
  if (dot(dn, n) < 0.0) dn = -dn;
  vNoise = field(p);
  vNormal = normalize(normalMatrix * dn);
  vec4 mv = modelViewMatrix * vec4(dp, 1.0);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const orbFragment = /* glsl */ `
uniform float uTime;
uniform float uDark;
uniform vec3 uA;   // steel shadow
uniform vec3 uB;   // steel highlight
uniform vec3 uC;   // signal red
varying vec3 vNormal;
varying vec3 vView;
varying float vNoise;
void main(){
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vView);
  vec3 R = reflect(-V, N);
  float ndv = max(dot(N, V), 0.0);

  // fake studio environment for a liquid-metal look
  float env = smoothstep(-0.35, 0.95, R.y) * 0.85 + pow(max(R.y, 0.0), 10.0) * 0.9;
  env += smoothstep(0.86, 1.0, sin(R.x * 5.0 + R.y * 1.5 + uTime * 0.25)) * 0.35;
  env += smoothstep(0.93, 1.0, sin(R.z * 9.0 - uTime * 0.2)) * 0.15;
  vec3 chrome = mix(uA, uB, clamp(env, 0.0, 1.0));

  vec3 L1 = normalize(vec3(-0.6, 0.8, 0.7));
  vec3 L2 = normalize(vec3(0.9, -0.25, -0.2));
  float diff = max(dot(N, L1), 0.0);
  float spec = pow(max(dot(reflect(-L1, N), V), 0.0), 64.0);

  // red key light from the right + pulsing red rim
  float rim = pow(1.0 - ndv, 2.6);
  float pulse = 0.75 + 0.25 * sin(uTime * 1.2);
  float redSpec = pow(max(dot(reflect(-L2, N), V), 0.0), 14.0);
  float redSide = smoothstep(0.1, 0.9, dot(N, L2));
  vec3 red = uC * (rim * 1.5 * pulse + redSpec * 1.4 + redSide * 0.35);
  red += uC * smoothstep(0.28, 0.5, vNoise) * 0.25 * pulse;

  vec3 dark = chrome * (0.25 + 0.75 * diff) * 0.85 + red + spec * 1.1;
  vec3 light = mix(chrome, vec3(1.0), 0.25) * (0.7 + 0.3 * diff) + uC * (rim * 0.9 + redSpec * 0.7) * pulse + spec * 0.6;
  gl_FragColor = vec4(mix(light, dark, uDark), 1.0);
}`;

const particleVertex = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
attribute float aScale;
attribute float aSeed;
varying float vAlpha;
varying float vSeed;
void main(){
  vec3 p = position;
  p.y += sin(uTime * 0.3 + aSeed * 6.28) * 0.08;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aScale * uPixelRatio * (26.0 / -mv.z);
  vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.4 + aSeed * 40.0));
  vSeed = aSeed;
}`;

const particleFragment = /* glsl */ `
uniform float uDark;
uniform vec3 uA;
uniform vec3 uB;
varying float vAlpha;
varying float vSeed;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  vec3 c = vSeed > 0.86 ? uB : uA;
  vec3 col = mix(c * 0.8, c, uDark);
  gl_FragColor = vec4(col, a * vAlpha * mix(0.55, 0.9, uDark));
}`;

const PALETTE = {
  dark: { a: "#0c0e12", b: "#c3c9d2", c: "#ff2424" },
  light: { a: "#7b828c", b: "#f4f6f8", c: "#e1061a" },
};
const PARTICLES = {
  dark: { a: "#9aa3ae", b: "#ff2a2a" },
  light: { a: "#4b525c", b: "#e1061a" },
};

type SceneProps = { dark: boolean; mouse: React.MutableRefObject<{ x: number; y: number }> };

const Orb = ({ dark, mouse }: SceneProps) => {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const { viewport, size } = useThree();
  const isMobile = size.width < 768;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uEnergy: { value: 0 },
      uDark: { value: 1 },
      uA: { value: new THREE.Color(PALETTE.dark.a) },
      uB: { value: new THREE.Color(PALETTE.dark.b) },
      uC: { value: new THREE.Color(PALETTE.dark.c) },
    }),
    [],
  );

  useEffect(() => {
    const p = dark ? PALETTE.dark : PALETTE.light;
    uniforms.uA.value.set(p.a);
    uniforms.uB.value.set(p.b);
    uniforms.uC.value.set(p.c);
  }, [dark, uniforms]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    uniforms.uTime.value = t;
    uniforms.uDark.value = THREE.MathUtils.damp(uniforms.uDark.value, dark ? 1 : 0, 4, delta);
    const m = mouse.current;
    const energy = Math.min(1, Math.hypot(m.x, m.y));
    uniforms.uEnergy.value = THREE.MathUtils.damp(uniforms.uEnergy.value, energy, 2, delta);

    const scroll = Math.min(1.5, window.scrollY / window.innerHeight);
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, m.x * 0.6 + t * 0.08, 3, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -m.y * 0.4, 3, delta);
      const baseX = isMobile ? viewport.width * 0.3 : viewport.width * 0.2;
      const baseY = isMobile ? viewport.height * 0.27 : 0;
      group.current.position.x = THREE.MathUtils.damp(group.current.position.x, baseX + m.x * 0.25, 3, delta);
      group.current.position.y = baseY - scroll * 1.6 + Math.sin(t * 0.6) * 0.06;
      const s = (isMobile ? 0.52 : 1) * (1 + scroll * 0.35);
      group.current.scale.setScalar(s);
    }
    if (mesh.current) mesh.current.rotation.z = t * 0.05;
  });

  return (
    <group ref={group}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.35, isMobile ? 40 : 72]} />
        <shaderMaterial vertexShader={orbVertex} fragmentShader={orbFragment} uniforms={uniforms} />
      </mesh>
      <Rings dark={dark} />
    </group>
  );
};

const Rings = ({ dark }: { dark: boolean }) => {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (a.current) a.current.rotation.set(1.2 + Math.sin(t * 0.2) * 0.1, t * 0.15, 0.3);
    if (b.current) b.current.rotation.set(-0.6, -t * 0.1, 1.1 + Math.cos(t * 0.25) * 0.1);
  });
  const color = dark ? "#c3c9d2" : "#1f2328";
  const red = dark ? "#ff2424" : "#e1061a";
  return (
    <>
      <mesh ref={a}>
        <torusGeometry args={[2.05, 0.004, 8, 200]} />
        <meshBasicMaterial color={color} transparent opacity={dark ? 0.22 : 0.18} />
      </mesh>
      <mesh ref={b}>
        <torusGeometry args={[2.45, 0.004, 8, 200]} />
        <meshBasicMaterial color={red} transparent opacity={dark ? 0.45 : 0.35} />
      </mesh>
    </>
  );
};

const Particles = ({ dark, count }: { dark: boolean; count: number }) => {
  const points = useRef<THREE.Points>(null);
  const { gl } = useThree();
  const [geo, uniforms] = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const scale = new Float32Array(count);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.pow(Math.random(), 0.6) * 5.5;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th) * 1.6;
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.9;
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 1.5;
      scale[i] = 0.6 + Math.random() * 2.4;
      seed[i] = Math.random();
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aScale", new THREE.BufferAttribute(scale, 1));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    const u = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      uDark: { value: 1 },
      uA: { value: new THREE.Color(PARTICLES.dark.a) },
      uB: { value: new THREE.Color(PARTICLES.dark.b) },
    };
    return [g, u] as const;
  }, [count, gl]);

  useEffect(() => {
    const p = dark ? PARTICLES.dark : PARTICLES.light;
    uniforms.uA.value.set(p.a);
    uniforms.uB.value.set(p.b);
  }, [dark, uniforms]);

  useFrame((state, delta) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uDark.value = THREE.MathUtils.damp(uniforms.uDark.value, dark ? 1 : 0, 4, delta);
    if (points.current) {
      points.current.rotation.y += delta * 0.015;
      points.current.position.y = (window.scrollY / window.innerHeight) * 0.8;
    }
  });

  return (
    <points ref={points} geometry={geo}>
      <shaderMaterial
        vertexShader={particleVertex}
        fragmentShader={particleFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
};

const HeroScene = ({ dark }: { dark: boolean }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" });
    if (wrap.current) io.observe(wrap.current);
    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, isMobile ? 1.5 : 1.8]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Orb dark={dark} mouse={mouse} />
        <Particles dark={dark} count={isMobile ? 700 : 1800} />
      </Canvas>
    </div>
  );
};

export default HeroScene;
