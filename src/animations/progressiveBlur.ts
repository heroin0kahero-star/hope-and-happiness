import {
  Camera,
  Mesh,
  Plane,
  Program,
  Renderer,
  Texture,
  Transform,
  type OGLRenderingContext,
} from 'ogl';

export interface ProgressiveBlurEntry {
  id: string;
  element: HTMLElement;
  src: string;
  borderRadius: number;
  strength: number;
  mesh: Mesh;
  program: Program;
  texture: Texture;
  loaded: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 position;
  attribute vec2 uv;

  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/**
 * Multi-tap progressive directional blur shader inspired by JorgeCapillo/webgl-progressive-blur.
 * Blur intensifies progressively along the vertical gradient based on scroll progress.
 */
const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uMap;
  uniform float uBlurAmount;
  uniform float uTime;
  uniform float uRadius;
  uniform vec2 uImageSize;
  uniform vec2 uPlaneSize;
  uniform float uReady;

  varying vec2 vUv;

  float hash(vec2 co) {
    return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
  }

  vec2 coverUv(vec2 uv, vec2 imgSize, vec2 planeSize) {
    float imgRatio = imgSize.x / max(imgSize.y, 1.0);
    float planeRatio = planeSize.x / max(planeSize.y, 1.0);
    vec2 s = vec2(1.0);
    if (planeRatio > imgRatio) {
      s.y = imgRatio / planeRatio;
    } else {
      s.x = planeRatio / imgRatio;
    }
    return (uv - 0.5) * s + 0.5;
  }

  float roundedBoxSDF(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  void main() {
    vec2 uv = coverUv(vUv, uImageSize, uPlaneSize);

    // Progressive gradient: crisp through center/top, gently optical blur near bottom/edges as scroll progresses
    float edgeMask = smoothstep(0.18, 1.0, abs(vUv.y - 0.42) * 1.65);
    float blurRadius = edgeMask * uBlurAmount * 0.016;

    vec4 sum = vec4(0.0);
    float total = 0.0;

    for (int i = -4; i <= 4; i++) {
      float t = float(i);
      float w = 1.0 - abs(t) * 0.12;
      vec2 offsetY = vec2(0.0, t * blurRadius);
      vec2 offsetX = vec2(t * blurRadius * 0.45, 0.0);
      sum += texture2D(uMap, clamp(uv + offsetY, 0.002, 0.998)) * w;
      sum += texture2D(uMap, clamp(uv + offsetX, 0.002, 0.998)) * w * 0.4;
      total += w * 1.4;
    }

    vec4 color = sum / max(total, 1.0);

    // Whisper-soft film grain overlay
    float grain = (hash(vUv * uPlaneSize + uTime * 0.12) - 0.5) * 0.022 * edgeMask * clamp(uBlurAmount, 0.0, 1.5);
    color.rgb += grain;

    // Smooth rounded corner alpha mask matching the DOM frame
    vec2 p = (vUv - 0.5) * uPlaneSize;
    float d = roundedBoxSDF(p, uPlaneSize * 0.5, min(uRadius, min(uPlaneSize.x, uPlaneSize.y) * 0.5));
    float alpha = (1.0 - smoothstep(-1.0, 1.0, d)) * uReady;

    gl_FragColor = vec4(color.rgb, alpha);
  }
`;

export class SharedProgressiveBlurEngine {
  private renderer: Renderer | null = null;
  private gl: OGLRenderingContext | null = null;
  private camera: Camera | null = null;
  private scene: Transform | null = null;
  private geometry: Plane | null = null;
  private entries = new Map<string, ProgressiveBlurEntry>();
  private rafId: number | null = null;
  private width = 0;
  private height = 0;
  private active = false;
  private startTime = performance.now();

  public init(canvas: HTMLCanvasElement): boolean {
    try {
      const renderer = new Renderer({
        canvas,
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 1.75),
        premultipliedAlpha: false,
      });
      const gl = renderer.gl;
      if (!gl) return false;

      const camera = new Camera(gl, { near: 0.1, far: 100 });
      camera.position.z = 5;

      const scene = new Transform();
      const geometry = new Plane(gl, { width: 1, height: 1, widthSegments: 1, heightSegments: 1 });

      this.renderer = renderer;
      this.gl = gl;
      this.camera = camera;
      this.scene = scene;
      this.geometry = geometry;
      this.active = true;

      this.resize();
      window.addEventListener('resize', this.resize);
      this.loop();
      return true;
    } catch {
      this.active = false;
      return false;
    }
  }

  public isActive(): boolean {
    return this.active;
  }

  private resize = (): void => {
    if (!this.renderer || !this.camera) return;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.renderer.setSize(this.width, this.height);
    this.camera.orthographic({
      left: -this.width / 2,
      right: this.width / 2,
      top: this.height / 2,
      bottom: -this.height / 2,
    });
  };

  public register(
    id: string,
    element: HTMLElement,
    src: string,
    borderRadius = 32,
    strength = 1
  ): void {
    if (!this.active || !this.gl || !this.geometry || !this.scene) return;
    if (this.entries.has(id)) {
      this.unregister(id);
    }

    const gl = this.gl;
    const texture = new Texture(gl, {
      generateMipmaps: false,
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
    });

    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uMap: { value: texture },
        uBlurAmount: { value: 0 },
        uTime: { value: 0 },
        uRadius: { value: borderRadius },
        uImageSize: { value: [1, 1] },
        uPlaneSize: { value: [1, 1] },
        uReady: { value: 0 },
      },
    });

    const mesh = new Mesh(gl, { geometry: this.geometry, program });
    mesh.setParent(this.scene);

    const entry: ProgressiveBlurEntry = {
      id,
      element,
      src,
      borderRadius,
      strength,
      mesh,
      program,
      texture,
      loaded: false,
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!this.entries.has(id)) return;
      texture.image = img;
      program.uniforms.uImageSize.value = [img.naturalWidth || 1, img.naturalHeight || 1];
      entry.loaded = true;
    };
    img.src = src;

    this.entries.set(id, entry);
  }

  public unregister(id: string): void {
    const entry = this.entries.get(id);
    if (!entry) return;
    entry.mesh.setParent(null);
    this.entries.delete(id);
  }

  private loop = (): void => {
    if (!this.active || !this.renderer || !this.scene || !this.camera) return;

    const elapsed = (performance.now() - this.startTime) * 0.001;
    let hasVisible = false;

    this.entries.forEach((entry) => {
      const rect = entry.element.getBoundingClientRect();
      const inView =
        rect.width > 0 &&
        rect.height > 0 &&
        rect.bottom > -120 &&
        rect.top < this.height + 120;

      if (!inView || !entry.loaded) {
        entry.mesh.visible = false;
        return;
      }

      hasVisible = true;
      entry.mesh.visible = true;

      // Sync WebGL plane position and size directly with DOM element
      entry.mesh.scale.set(rect.width, rect.height, 1);
      entry.mesh.position.set(
        rect.left - this.width / 2 + rect.width / 2,
        this.height / 2 - rect.top - rect.height / 2,
        0
      );

      // Compute progressive optical blur responding to viewport center distance
      const center = rect.top + rect.height / 2;
      const distNorm = Math.abs(center - this.height / 2) / Math.max(this.height * 0.72, 1);
      const blurTarget = Math.min(1.6, Math.max(0.08, distNorm * 1.15)) * entry.strength;

      const cur = entry.program.uniforms.uBlurAmount.value as number;
      entry.program.uniforms.uBlurAmount.value = cur + (blurTarget - cur) * 0.1;
      entry.program.uniforms.uTime.value = elapsed;
      entry.program.uniforms.uPlaneSize.value = [rect.width, rect.height];

      const curReady = entry.program.uniforms.uReady.value as number;
      entry.program.uniforms.uReady.value = Math.min(1, curReady + 0.08);
    });

    if (hasVisible) {
      this.renderer.render({ scene: this.scene, camera: this.camera });
    } else if (this.gl) {
      this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    }

    this.rafId = requestAnimationFrame(this.loop);
  };

  public destroy(): void {
    this.active = false;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.resize);
    this.entries.forEach((entry) => entry.mesh.setParent(null));
    this.entries.clear();
    this.renderer = null;
    this.gl = null;
    this.camera = null;
    this.scene = null;
    this.geometry = null;
  }
}
