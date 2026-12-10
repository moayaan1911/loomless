"use client";

import { useEffect, useRef } from "react";

/*
 * The live aperture behind the page, in raw WebGL and no library.
 *
 * Geometry is built once in world units: 84 concentric rings plus a field of
 * sparks. The vertex shader rotates each ring by a seed-derived angle, breathes
 * its radius over time and pushes everything through a perspective matrix, so
 * the rings read as a focus ring stack in space while the page scrolls the
 * whole thing slightly. Two draw calls per frame, both additive: sparks, then
 * rings. Idle cost is one animation frame loop with no per-frame allocation.
 */

const RINGS = 84;
const SEGMENTS = 56;
const SPARKS = 640;
const DEPTH = 4.2;
const SPAN = 9.4;
const FOV = Math.PI / 3.4;
const TAU = Math.PI * 2;

const RING_VERT = `
attribute vec2 a_dir;
attribute float a_radius;
attribute float a_seed;
uniform mat4 u_proj;
uniform float u_t;
uniform vec2 u_drift;
varying float v_fade;
varying float v_seed;
varying float v_radius;

void main() {
  float spin = u_t * (0.012 + a_seed * 0.022);
  float angle = atan(a_dir.y, a_dir.x) + spin;
  float breathe = 1.0 + 0.045 * sin(u_t * 0.55 + a_radius * 2.3);
  vec2 p = vec2(cos(angle), sin(angle)) * a_radius * breathe + u_drift;

  gl_Position = u_proj * vec4(p, -${DEPTH.toFixed(1)}, 1.0);

  float rim = 1.0 - smoothstep(3.4, 9.0, a_radius);
  float inner = smoothstep(0.18, 0.9, a_radius);
  v_fade = rim * inner;
  v_seed = a_seed;
  v_radius = a_radius;
}
`;

const RING_FRAG = `
precision mediump float;
varying float v_fade;
varying float v_seed;
varying float v_radius;

void main() {
  vec3 deep = vec3(0.294, 0.271, 0.910);
  vec3 bright = vec3(0.545, 0.525, 1.0);
  vec3 violet = vec3(0.710, 0.486, 1.0);
  vec3 col = mix(deep, bright, fract(v_seed * 5.13));
  col = mix(col, violet, smoothstep(1.6, 9.0, v_radius) * 0.55);
  float pulse = 0.55 + 0.45 * sin(v_radius * 0.9 - 1.2);
  gl_FragColor = vec4(col * pulse, v_fade * 0.30);
}
`;

const SPARK_VERT = `
attribute vec2 a_dir;
attribute float a_seed;
attribute float a_speed;
uniform mat4 u_proj;
uniform float u_t;
uniform vec2 u_drift;
varying float v_alpha;

void main() {
  float r = mod(a_seed * 8.4 + u_t * a_speed, ${SPAN.toFixed(1)});
  float angle = atan(a_dir.y, a_dir.x) + u_t * 0.02;
  vec2 p = vec2(cos(angle), sin(angle)) * r + u_drift;

  gl_Position = u_proj * vec4(p, -${DEPTH.toFixed(1)}, 1.0);
  gl_PointSize = 1.2 + a_speed * 5.0;
  v_alpha = smoothstep(0.0, 1.6, r) * (1.0 - smoothstep(${(SPAN * 0.35).toFixed(1)}, ${SPAN.toFixed(1)}, r));
}
`;

const SPARK_FRAG = `
precision mediump float;
varying float v_alpha;

void main() {
  gl_FragColor = vec4(vec3(0.86, 0.89, 1.0), v_alpha * 0.55);
}
`;

/** Deterministic pseudo random, so a reload looks exactly the same. */
function hash(value: number): number {
  const x = Math.sin(value * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

/** Column major perspective matrix, the layout WebGL expects. */
function perspective(fovY: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fovY / 2);
  const range = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (near + far) * range, -1,
    0, 0, near * far * range * 2, 0,
  ]);
}

/** Concentric rings as line segments, each ring with its own seed. */
function buildRings() {
  const dirs: number[] = [];
  const radii: number[] = [];
  const seeds: number[] = [];

  for (let ring = 0; ring < RINGS; ring += 1) {
    const t = ring / (RINGS - 1);
    const radius = 0.24 + t * t * 9.1;
    const seed = hash(ring + 7);
    for (let segment = 0; segment < SEGMENTS; segment += 1) {
      const a0 = (segment / SEGMENTS) * TAU;
      const a1 = ((segment + 1) / SEGMENTS) * TAU;
      dirs.push(Math.cos(a0), Math.sin(a0), Math.cos(a1), Math.sin(a1));
      radii.push(radius, radius);
      seeds.push(seed, seed);
    }
  }

  return {
    dirs: new Float32Array(dirs),
    radii: new Float32Array(radii),
    seeds: new Float32Array(seeds),
    count: RINGS * SEGMENTS * 2,
  };
}

/** Sparks drifting outward through the same plane as the rings. */
function buildSparks() {
  const dirs: number[] = [];
  const seeds: number[] = [];
  const speeds: number[] = [];

  for (let spark = 0; spark < SPARKS; spark += 1) {
    const angle = hash(spark * 2.3) * TAU;
    dirs.push(Math.cos(angle), Math.sin(angle));
    seeds.push(hash(spark * 4.7));
    speeds.push(0.012 + hash(spark * 9.1) * 0.05);
  }

  return {
    dirs: new Float32Array(dirs),
    seeds: new Float32Array(seeds),
    speeds: new Float32Array(speeds),
    count: SPARKS,
  };
}

/**
 * Renders the aperture and keeps the middle of the frame calm, so headline copy
 * sitting on top keeps its contrast whatever the rings are doing.
 */
export default function ApertureBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });

    if (!gl) {
      canvas.style.display = "none";
      return;
    }

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const link = (vertexSource: string, fragmentSource: string) => {
      const vertex = compile(gl.VERTEX_SHADER, vertexSource);
      const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
      if (!vertex || !fragment) return null;
      const program = gl.createProgram();
      if (!program) return null;
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
      return program;
    };

    const ringProgram = link(RING_VERT, RING_FRAG);
    const sparkProgram = link(SPARK_VERT, SPARK_FRAG);
    if (!ringProgram || !sparkProgram) {
      canvas.style.display = "none";
      return;
    }

    const rings = buildRings();
    const sparks = buildSparks();

    const ringDir = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, ringDir);
    gl.bufferData(gl.ARRAY_BUFFER, rings.dirs, gl.STATIC_DRAW);

    const ringRadius = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, ringRadius);
    gl.bufferData(gl.ARRAY_BUFFER, rings.radii, gl.STATIC_DRAW);

    const ringSeed = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, ringSeed);
    gl.bufferData(gl.ARRAY_BUFFER, rings.seeds, gl.STATIC_DRAW);

    const sparkDir = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sparkDir);
    gl.bufferData(gl.ARRAY_BUFFER, sparks.dirs, gl.STATIC_DRAW);

    const sparkSeed = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sparkSeed);
    gl.bufferData(gl.ARRAY_BUFFER, sparks.seeds, gl.STATIC_DRAW);

    const sparkSpeed = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sparkSpeed);
    gl.bufferData(gl.ARRAY_BUFFER, sparks.speeds, gl.STATIC_DRAW);

    const ringLoc = {
      proj: gl.getUniformLocation(ringProgram, "u_proj"),
      time: gl.getUniformLocation(ringProgram, "u_t"),
      drift: gl.getUniformLocation(ringProgram, "u_drift"),
      dir: gl.getAttribLocation(ringProgram, "a_dir"),
      radius: gl.getAttribLocation(ringProgram, "a_radius"),
      seed: gl.getAttribLocation(ringProgram, "a_seed"),
    };

    const sparkLoc = {
      proj: gl.getUniformLocation(sparkProgram, "u_proj"),
      time: gl.getUniformLocation(sparkProgram, "u_t"),
      drift: gl.getUniformLocation(sparkProgram, "u_drift"),
      dir: gl.getAttribLocation(sparkProgram, "a_dir"),
      seed: gl.getAttribLocation(sparkProgram, "a_seed"),
      speed: gl.getAttribLocation(sparkProgram, "a_speed"),
    };

    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let projection = perspective(FOV, 1, 0.1, 40);

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5) * 0.85;
      const width = Math.max(Math.floor(canvas.clientWidth * ratio), 1);
      const height = Math.max(Math.floor(canvas.clientHeight * ratio), 1);
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      projection = perspective(FOV, width / height, 0.1, 40);
    };

    resize();

    const draw = (seconds: number, scroll: number) => {
      gl.clearColor(0.02, 0.024, 0.059, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const driftX = Math.sin(seconds * 0.11) * 0.34;
      const driftY = Math.cos(seconds * 0.09) * 0.26 - scroll;

      gl.useProgram(sparkProgram);
      gl.bindBuffer(gl.ARRAY_BUFFER, sparkDir);
      gl.enableVertexAttribArray(sparkLoc.dir);
      gl.vertexAttribPointer(sparkLoc.dir, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, sparkSeed);
      gl.enableVertexAttribArray(sparkLoc.seed);
      gl.vertexAttribPointer(sparkLoc.seed, 1, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, sparkSpeed);
      gl.enableVertexAttribArray(sparkLoc.speed);
      gl.vertexAttribPointer(sparkLoc.speed, 1, gl.FLOAT, false, 0, 0);
      gl.uniformMatrix4fv(sparkLoc.proj, false, projection);
      gl.uniform1f(sparkLoc.time, seconds);
      gl.uniform2f(sparkLoc.drift, driftX, driftY);
      gl.drawArrays(gl.POINTS, 0, sparks.count);

      gl.useProgram(ringProgram);
      gl.bindBuffer(gl.ARRAY_BUFFER, ringDir);
      gl.enableVertexAttribArray(ringLoc.dir);
      gl.vertexAttribPointer(ringLoc.dir, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, ringRadius);
      gl.enableVertexAttribArray(ringLoc.radius);
      gl.vertexAttribPointer(ringLoc.radius, 1, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, ringSeed);
      gl.enableVertexAttribArray(ringLoc.seed);
      gl.vertexAttribPointer(ringLoc.seed, 1, gl.FLOAT, false, 0, 0);
      gl.uniformMatrix4fv(ringLoc.proj, false, projection);
      gl.uniform1f(ringLoc.time, seconds);
      gl.uniform2f(ringLoc.drift, driftX, driftY);
      gl.drawArrays(gl.LINES, 0, rings.count);
    };

    let frame = 0;
    let scroll = 0;
    const start = performance.now();

    const loop = (now: number) => {
      draw((now - start) / 1000, scroll);
      frame = requestAnimationFrame(loop);
    };

    const onScroll = () => {
      scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 3) * 0.22;
    };

    if (reduced) {
      draw(5.6, 0);
    } else {
      frame = requestAnimationFrame(loop);
    }

    const onVisibility = () => {
      if (reduced) return;
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(loop);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(ringDir);
      gl.deleteBuffer(ringRadius);
      gl.deleteBuffer(ringSeed);
      gl.deleteBuffer(sparkDir);
      gl.deleteBuffer(sparkSeed);
      gl.deleteBuffer(sparkSpeed);
      gl.deleteProgram(ringProgram);
      gl.deleteProgram(sparkProgram);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="bg-wash" />
      <canvas ref={canvasRef} aria-hidden="true" className="bg-canvas" />
      <div aria-hidden="true" className="bg-scrim" />
    </>
  );
}
