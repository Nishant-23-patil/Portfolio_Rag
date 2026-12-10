import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ORBIT_SKILLS, OrbitSkillTile } from "../data/portfolioData";

interface TileEntry {
  mesh: THREE.Group;
  angle: number;
}

function createRoundedRectTexture(
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  w = 256,
  h = 256
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createSkillTileTexture(skill: OrbitSkillTile): THREE.CanvasTexture {
  return createRoundedRectTexture((ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);

    const r = 42;
    ctx.beginPath();
    ctx.roundRect(12, 12, w - 24, h - 24, r);
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#1c120e");
    grad.addColorStop(1, "#0e0806");
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = 6;
    ctx.strokeStyle = skill.accent;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(w - 46, 46, 8, 0, Math.PI * 2);
    ctx.fillStyle = skill.accent;
    ctx.fill();

    ctx.fillStyle = skill.accent;
    ctx.font = "800 80px Outfit, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(skill.short, w / 2, h / 2 - 14);

    ctx.fillStyle = "#e8dcd5";
    ctx.font = "600 28px Outfit, sans-serif";
    ctx.fillText(skill.name, w / 2, h - 52);
  });
}

function createLaptopScreenTexture(): THREE.CanvasTexture {
  return createRoundedRectTexture(
    (ctx, w, h) => {
      ctx.fillStyle = "#0e0907";
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "#19100c";
      ctx.fillRect(0, 0, w, 46);
      const dots = ["#ff5f56", "#ffbd2e", "#27c93f"];
      dots.forEach((c, i) => {
        ctx.beginPath();
        ctx.arc(28 + i * 24, 23, 7, 0, Math.PI * 2);
        ctx.fillStyle = c;
        ctx.fill();
      });

      ctx.fillStyle = "#8a756a";
      ctx.font = "500 18px 'JetBrains Mono', monospace";
      ctx.fillText("dsa_agent.py", 120, 29);

      const lines: { text: string; color: string; indent?: number }[] = [
        { text: "import ollama", color: "#fb923c" },
        { text: "from fastapi import FastAPI", color: "#38bdf8" },
        { text: "", color: "#fff" },
        { text: "app = FastAPI(title='Nova AI')", color: "#f8fafc" },
        { text: "", color: "#fff" },
        { text: "@app.post('/agent/solve')", color: "#fbbf24" },
        { text: "async def solve_dsa(problem: str):", color: "#e2e8f0" },
        { text: "plan = analyze_constraints(problem)", color: "#a5f3fc", indent: 22 },
        { text: "res = ollama.chat(", color: "#fdba74", indent: 22 },
        { text: "model='qwen2.5-coder',", color: "#86efac", indent: 44 },
        { text: "messages=[{'role': 'user', 'content': plan}]", color: "#86efac", indent: 44 },
        { text: ")", color: "#fdba74", indent: 22 },
        { text: "return {'complexity': 'O(n log n)', 'ok': True}", color: "#ff7b29", indent: 22 },
      ];

      ctx.font = "500 18px 'JetBrains Mono', monospace";
      lines.forEach((line, idx) => {
        ctx.fillStyle = line.color;
        ctx.fillText(line.text, 24 + (line.indent ?? 0), 84 + idx * 30);
      });
    },
    512,
    512
  );
}

function createSoftDotTexture(): THREE.CanvasTexture {
  return createRoundedRectTexture(
    (ctx, w, h) => {
      const grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      grad.addColorStop(0, "rgba(255, 210, 170, 1)");
      grad.addColorStop(0.35, "rgba(255, 118, 38, 0.92)");
      grad.addColorStop(1, "rgba(255, 90, 20, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    },
    64,
    64
  );
}

function createLightningMesh(material: THREE.Material): THREE.Mesh {
  const shape = new THREE.Shape();
  shape.moveTo(0.15, 0.9);
  shape.lineTo(-0.42, 0.08);
  shape.lineTo(-0.04, 0.08);
  shape.lineTo(-0.22, -0.9);
  shape.lineTo(0.45, -0.04);
  shape.lineTo(0.06, -0.04);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.05,
    bevelThickness: 0.05,
  });
  geom.center();
  return new THREE.Mesh(geom, material);
}

export class PortfolioScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;

  private heroGroup = new THREE.Group();
  private skillsRingGroup = new THREE.Group();
  private skillTiles: TileEntry[] = [];
  private laptopGroup = new THREE.Group();
  private boltTop!: THREE.Mesh;
  private boltBottom!: THREE.Mesh;

  private projectShardsGroup = new THREE.Group();
  private ambientPoints!: THREE.Points;

  private mouseX = 0;
  private mouseY = 0;
  private targetMouseX = 0;
  private targetMouseY = 0;
  private scrollProgress = 0;
  private targetScroll = 0;

  private isMobile = false;
  private reducedMotion = false;
  private rafId = 0;
  private clock = new THREE.Clock();
  private disposables: { dispose: () => void }[] = [];

  constructor(container: HTMLElement) {
    this.container = container;
    this.isMobile = window.innerWidth < 900;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    this.camera.position.set(0, 0.15, this.isMobile ? 9.8 : 8.4);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    container.appendChild(this.renderer.domElement);

    this.composer = new EffectComposer(this.renderer);
    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.38,
      0.6,
      0.62
    );
    this.composer.addPass(this.bloomPass);

    this.setupLights();
    this.buildHeroScene();
    this.buildProjectAccents();
    this.buildAmbientParticles();
    this.applyResponsiveLayout();

    window.addEventListener("pointermove", this.handlePointerMove);
    window.addEventListener("resize", this.handleResize);

    this.animate();
  }

  private track<T extends { dispose: () => void }>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private setupLights(): void {
    const ambient = new THREE.AmbientLight(0xffdec7, 1.15);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff1e6, 2.2);
    keyLight.position.set(4, 6, 7);
    this.scene.add(keyLight);

    const orangeRim = new THREE.PointLight(0xff5e14, 16, 22, 1.5);
    orangeRim.position.set(-2.5, 2.8, 3.2);
    this.scene.add(orangeRim);

    const warmFill = new THREE.PointLight(0xff9f59, 10, 18, 1.6);
    warmFill.position.set(4.5, -1.5, 4);
    this.scene.add(warmFill);
  }

  private buildHeroScene(): void {
    this.scene.add(this.heroGroup);

    // 1. Floating 3D Laptop centerpiece (follows mouse, zero floating character)
    const chassisMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x2a1f1b,
        roughness: 0.28,
        metalness: 0.78,
      })
    );
    const accentTrimMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xff6b22,
        emissive: 0xb83800,
        emissiveIntensity: 0.35,
        roughness: 0.3,
        metalness: 0.5,
      })
    );
    const laptopBase = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(1.78, 0.08, 1.18)),
      chassisMat
    );
    const keyboardPad = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(1.52, 0.78)),
      this.track(new THREE.MeshBasicMaterial({ color: 0x140d0a }))
    );
    keyboardPad.rotation.x = -Math.PI / 2;
    keyboardPad.position.set(0, 0.044, -0.02);

    const trackpad = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(0.48, 0.26)),
      accentTrimMat
    );
    trackpad.rotation.x = -Math.PI / 2;
    trackpad.position.set(0, 0.044, 0.44);

    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.04, -0.56);
    lidGroup.rotation.x = -0.28;
    const lidBody = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(1.78, 1.16, 0.055)),
      chassisMat
    );
    lidBody.position.set(0, 0.58, 0);

    const screenTex = this.track(createLaptopScreenTexture());
    const screenPlane = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(1.64, 1.02)),
      this.track(new THREE.MeshBasicMaterial({ map: screenTex }))
    );
    screenPlane.position.set(0, 0.58, 0.032);
    lidGroup.add(lidBody, screenPlane);

    this.laptopGroup.add(laptopBase, keyboardPad, trackpad, lidGroup);
    this.laptopGroup.position.set(0, -0.18, 0.15);
    this.laptopGroup.rotation.set(0.24, -0.35, -0.04);
    this.laptopGroup.scale.setScalar(1.16);
    this.heroGroup.add(this.laptopGroup);

    // 2. Orbiting Skills Ring around the laptop
    const ringGeom = this.track(new THREE.TorusGeometry(2.15, 0.015, 12, 96));
    const ringMat = this.track(
      new THREE.MeshBasicMaterial({
        color: 0xff6f28,
        transparent: true,
        opacity: 0.58,
      })
    );
    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    ringMesh.rotation.x = Math.PI / 2 - 0.34;
    ringMesh.rotation.y = 0.2;
    this.skillsRingGroup.add(ringMesh);

    const tileBackMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x160d09,
        roughness: 0.35,
        metalness: 0.45,
      })
    );
    const tileBoxGeom = this.track(new THREE.BoxGeometry(0.54, 0.54, 0.08));

    ORBIT_SKILLS.forEach((skill, i) => {
      const tileGroup = new THREE.Group();
      const box = new THREE.Mesh(tileBoxGeom, tileBackMat);
      const tex = this.track(createSkillTileTexture(skill));
      const faceMat = this.track(
        new THREE.MeshBasicMaterial({ map: tex, transparent: true })
      );
      const front = new THREE.Mesh(
        this.track(new THREE.PlaneGeometry(0.52, 0.52)),
        faceMat
      );
      front.position.z = 0.043;
      const back = new THREE.Mesh(
        this.track(new THREE.PlaneGeometry(0.52, 0.52)),
        faceMat
      );
      back.rotation.y = Math.PI;
      back.position.z = -0.043;

      tileGroup.add(box, front, back);
      this.skillsRingGroup.add(tileGroup);
      this.skillTiles.push({
        mesh: tileGroup,
        angle: (i / ORBIT_SKILLS.length) * Math.PI * 2,
      });
    });

    this.skillsRingGroup.position.set(0, 0.05, 0);
    this.heroGroup.add(this.skillsRingGroup);

    // 3. Two Glossy Orange Lightning Shapes
    const boltMat = this.track(
      new THREE.MeshPhysicalMaterial({
        color: 0xff5a12,
        emissive: 0xd93800,
        emissiveIntensity: 0.42,
        roughness: 0.14,
        metalness: 0.22,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      })
    );

    this.boltTop = createLightningMesh(boltMat);
    this.track(this.boltTop.geometry);
    this.boltTop.scale.setScalar(0.5);
    this.boltTop.position.set(1.95, 1.4, 0.45);
    this.boltTop.rotation.set(0.15, -0.35, -0.2);

    this.boltBottom = createLightningMesh(boltMat);
    this.track(this.boltBottom.geometry);
    this.boltBottom.scale.setScalar(0.62);
    this.boltBottom.position.set(-2.1, -1.0, 0.85);
    this.boltBottom.rotation.set(-0.1, 0.4, 0.25);

    this.heroGroup.add(this.boltTop, this.boltBottom);
  }

  private buildProjectAccents(): void {
    this.scene.add(this.projectShardsGroup);
    const shardMat = this.track(
      new THREE.MeshPhysicalMaterial({
        color: 0xff621a,
        emissive: 0x992800,
        emissiveIntensity: 0.3,
        roughness: 0.2,
        metalness: 0.35,
        transparent: true,
        opacity: 0.42,
      })
    );
    const octaGeom = this.track(new THREE.OctahedronGeometry(0.22, 0));

    const positions: [number, number, number][] = [
      [-4.6, -7.2, -2.5],
      [4.5, -8.4, -2.2],
      [-4.2, -10.6, -3.0],
      [4.6, -11.4, -2.6],
    ];
    positions.forEach(([x, y, z], i) => {
      const m = new THREE.Mesh(octaGeom, shardMat);
      m.position.set(x, y, z);
      m.scale.setScalar(0.8 + (i % 2) * 0.45);
      this.projectShardsGroup.add(m);
    });
  }

  private buildAmbientParticles(): void {
    const count = this.isMobile ? 160 : 520;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = 4 - Math.random() * 24;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 9 - 2;
    }

    const geom = this.track(new THREE.BufferGeometry());
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const dotTex = this.track(createSoftDotTexture());
    const mat = this.track(
      new THREE.PointsMaterial({
        size: 0.085,
        map: dotTex,
        color: 0xff8d42,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );

    this.ambientPoints = new THREE.Points(geom, mat);
    this.scene.add(this.ambientPoints);
  }

  private applyResponsiveLayout(): void {
    this.isMobile = window.innerWidth < 900;
    if (this.isMobile) {
      this.heroGroup.position.set(0, -2.32, 0);
      this.heroGroup.scale.setScalar(0.54);
    } else {
      this.heroGroup.position.set(2.05, 0.05, 0);
      this.heroGroup.scale.setScalar(0.96);
    }
  }

  private handlePointerMove = (e: PointerEvent): void => {
    this.targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
    this.targetMouseY = -((e.clientY / window.innerHeight) * 2 - 1);
  };

  private handleResize = (): void => {
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.composer.setSize(width, height);
    this.bloomPass.setSize(width, height);
    this.applyResponsiveLayout();
  };

  public setScrollProgress(progress: number): void {
    this.targetScroll = Math.max(0, Math.min(1, progress));
  }

  private animate = (): void => {
    this.rafId = requestAnimationFrame(this.animate);

    const t = this.clock.getElapsedTime();
    const motionFactor = this.reducedMotion ? 0.15 : 1.0;

    this.mouseX += (this.targetMouseX - this.mouseX) * 0.08;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.08;
    this.scrollProgress += (this.targetScroll - this.scrollProgress) * 0.08;

    const camY = 0.15 - this.scrollProgress * 16.5;
    const camZ = (this.isMobile ? 9.8 : 8.4) - Math.sin(this.scrollProgress * Math.PI) * 0.45;
    this.camera.position.set(this.mouseX * 0.18, camY + this.mouseY * 0.12, camZ);
    this.camera.lookAt(0, camY - 0.1, 0);

    // Orbiting skill tiles
    const radius = 2.15;
    const tiltX = -0.34;
    this.skillTiles.forEach((entry, idx) => {
      const a = entry.angle + t * 0.32 * motionFactor;
      const x = Math.cos(a) * radius;
      const z = Math.sin(a) * radius;
      const y = Math.sin(a) * Math.sin(tiltX) * radius + Math.sin(t * 1.8 + idx) * 0.05;
      entry.mesh.position.set(x, y, z);
      entry.mesh.lookAt(this.camera.position);
    });

    // Floating laptop follows mouse smoothly
    this.laptopGroup.position.y = -0.18 + Math.sin(t * 1.4 * motionFactor) * 0.11;
    this.laptopGroup.rotation.y = -0.35 + this.mouseX * 0.32;
    this.laptopGroup.rotation.x = 0.24 - this.mouseY * 0.16;

    // Glossy lightning bolts
    this.boltTop.position.y = 1.4 + Math.sin(t * 1.9 * motionFactor) * 0.11;
    this.boltTop.rotation.z = -0.2 + Math.sin(t * 1.2 * motionFactor) * 0.08;
    this.boltBottom.position.y = -1.0 + Math.cos(t * 1.7 * motionFactor) * 0.11;
    this.boltBottom.rotation.z = 0.25 + Math.cos(t * 1.1 * motionFactor) * 0.08;

    this.projectShardsGroup.children.forEach((child, idx) => {
      child.rotation.x = t * 0.35 * motionFactor + idx;
      child.rotation.y = t * 0.45 * motionFactor + idx;
    });

    this.ambientPoints.rotation.y = t * 0.025 * motionFactor;

    this.composer.render();
  };

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener("pointermove", this.handlePointerMove);
    window.removeEventListener("resize", this.handleResize);

    this.disposables.forEach((d) => d.dispose());
    this.composer.dispose();
    this.renderer.dispose();

    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
