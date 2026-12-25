import {
  BufferAttribute, BufferGeometry, DoubleSide, Mesh, PerspectiveCamera, PlaneGeometry, Points, Scene,
  ShaderMaterial, SRGBColorSpace, TextureLoader, Vector2, Vector3, WebGLRenderer,
} from 'three'

/* The figure is made of points. It turns to the cursor, travels between the
   [data-figure] slots in the page, and pours into the career timeline. World units are CSS pixels. */

const CAMERA_Z = 1400
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const mix = (a: number, b: number, t: number) => a + (b - a) * t

type Cloud = { position: Float32Array; normal: Float32Array; color: Float32Array }

/** Surface of the stand-in bust: height y and angle a around the body. */
function bustAt(y: number, a: number) {
    const t = (y - 0.2) / 0.2
    const head = Math.abs(t) < 1 ? Math.sqrt(1 - t * t) * (t < 0 ? 1 - 0.2 * t * t : 1) : 0
    const s = clamp((-0.02 - y) / 0.34)
    const body = y < 0.1 ? 0.074 + 0.045 * smooth(0, -0.09, y) + 0.2 * smooth(-0.06, -0.3, y) + 0.02 * smooth(-0.25, -0.5, y) : 0
    const isBody = body > 0.14 * head
    const rx = Math.max(0.14 * head, body)
    const rz = Math.max(0.17 * head, y < 0.1 ? 0.07 + 0.09 * s : 0)
    const p = isBody ? 0.86 : 1
    const c = Math.cos(a), n = Math.sin(a)
    const x = rx * Math.sign(c) * Math.abs(c) ** p
    let z = rz * Math.sign(n) * Math.abs(n) ** p + 0.02 * head
    if (n > 0 && head > 0) {
      const g = (cx: number, w: number, cy: number, h: number) => Math.exp(-(((Math.abs(x) - cx) / w) ** 2) - ((y - cy) / h) ** 2)
      z += 0.042 * g(0, 0.017, 0.158, 0.028) + 0.022 * g(0, 0.013, 0.2, 0.034) - 0.03 * g(0.05, 0.024, 0.212, 0.02)
        + 0.01 * g(0.045, 0.04, 0.245, 0.014) + 0.012 * g(0, 0.03, 0.105, 0.012) + 0.012 * g(0, 0.035, 0.045, 0.02)
    }
  return new Vector3(x, y, z)
}

/** Stand-in used until a portrait photo exists: a sculpted bust drawn as scan lines. */
function bust(rows: number, density: number): Cloud {
  const at = bustAt
  const pos: number[] = [], nor: number[] = [], col: number[] = []
  const e = 0.004
  for (let r = 0; r < rows; r++) {
    const y = -0.5 + (r / (rows - 1)) * 0.898
    const count = Math.max(10, Math.round(Math.abs(at(y, 0).x) * density))
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + r * 0.7
      const p = at(y, a)
      const n = at(y, a + e).sub(at(y, a - e)).cross(at(y + e, a).sub(at(y - e, a))).normalize().negate()
      if (n.x * p.x + n.z * p.z < 0) n.negate()
      pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); col.push(0.91, 0.95, 0.93)
    }
  }
  return { position: new Float32Array(pos), normal: new Float32Array(nor), color: new Float32Array(col) }
}

const domeZ = (u: number, v: number) => 0.16 * Math.exp(-(((u - 0.5) / 0.26) ** 2)) * (0.65 + 0.35 * v)

/** The portrait photo as coloured points, on the same relief as the photo mesh. */
function photoCloud(img: HTMLImageElement, budget: number): Cloud {
  const aspect = img.width / img.height
  const h = Math.round(Math.sqrt(budget / aspect)), w = Math.round(h * aspect)
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h })
  const ctx = c.getContext('2d')!
  ctx.drawImage(img, 0, 0, w, h)
  const d = ctx.getImageData(0, 0, w, h).data
  const pos: number[] = [], nor: number[] = [], col: number[] = []
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4
    if (d[i + 3] < 128) continue
    const u = (x + 0.5) / w, v = 1 - (y + 0.5) / h
    pos.push((u - 0.5) * aspect, v - 0.5, domeZ(u, v)); nor.push(0, 0, 1)
    col.push(d[i] / 255, d[i + 1] / 255, d[i + 2] / 255)
  }
  return { position: new Float32Array(pos), normal: new Float32Array(nor), color: new Float32Array(col) }
}

const TURN = /* glsl */ `
  uniform vec3 uCenter; uniform float uScale; uniform vec2 uTurn;
  mat3 turn() {
    float a = cos(uTurn.x), b = sin(uTurn.x), c = cos(uTurn.y), d = sin(uTurn.y);
    return mat3(a, 0., -b, 0., 1., 0., b, 0., a) * mat3(1., 0., 0., 0., c, d, 0., -d, c);
  }`

const pointsVertex = /* glsl */ `
  attribute vec3 aColor; attribute vec4 aRand;
  uniform float uMorph, uTime, uStreamX, uPhoto, uAlpha, uSize; uniform vec2 uView, uSpan;
  varying vec3 vColor; varying float vAlpha;
  ${TURN}
  void main() {
    mat3 r = turn();
    vec3 n = r * normal;
    vec3 rest = uCenter + r * (position * uScale);
    float m = smoothstep(aRand.x * .55, aRand.x * .55 + .45, uMorph);
    float ang = aRand.y * 6.283 + uTime * (.3 + aRand.z);
    float rad = 3. + 26. * aRand.w * aRand.w;
    float fall = fract(aRand.z - uTime * (.015 + .03 * aRand.w));
    vec3 stream = vec3(uStreamX + cos(ang) * rad, (fall - .5) * uView.y * 1.15, sin(ang) * rad);
    vec3 p = mix(rest, stream, m);
    p += vec3(cos(ang), sin(ang * 1.3), sin(ang)) * sin(m * 3.1416) * (60. + 240. * aRand.w);
    float key = pow(max(dot(n, normalize(vec3(-.45, .35, .82))), 0.), 1.9);
    float hot = pow(max(dot(n, normalize(vec3(.95, .05, .1))), 0.), 1.6);
    vec3 lit = aColor * (.13 + key * 1.05) + vec3(1., .3, .16) * hot * 1.3;
    vec3 glow = mix(vec3(1., .353, .212), vec3(.91, .95, .93), step(.6, aRand.y));
    vColor = mix(mix(lit, aColor, uPhoto), glow, m);
    float front = mix(smoothstep(-.02, .22, n.z), smoothstep(.02, .3, uMorph), uPhoto);
    vAlpha = uAlpha * mix(front, step(aRand.w, .22) * .85 * smoothstep(uSpan.x, uSpan.x + 60., stream.y) * smoothstep(uSpan.y, uSpan.y - 60., stream.y), m);
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
    gl_PointSize = uSize * mix(1., .7 + aRand.z * 1.3, m);
  }`

const pointsFragment = /* glsl */ `
  varying vec3 vColor; varying float vAlpha;
  void main() {
    float a = vAlpha * smoothstep(.5, .32, length(gl_PointCoord - .5));
    if (a < .01) discard;
    gl_FragColor = vec4(vColor, a);
  }`

export function mountFigure(canvas: HTMLCanvasElement, portrait: string | null) {
  let renderer: WebGLRenderer
  try { renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true }) } catch { return () => {} }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const small = innerWidth < 800
  const scene = new Scene()
  const camera = new PerspectiveCamera(40, 1, 100, 4000)
  camera.position.z = CAMERA_Z

  const uniforms = {
    uCenter: { value: new Vector3() }, uScale: { value: 1 }, uTurn: { value: new Vector2() },
    uMorph: { value: 0 }, uTime: { value: 0 }, uStreamX: { value: 0 }, uPhoto: { value: 0 },
    uAlpha: { value: 0 }, uSize: { value: 2 }, uView: { value: new Vector2() }, uSpan: { value: new Vector2() },
  }

  const addCloud = (cloud: Cloud) => {
    const g = new BufferGeometry()
    const count = cloud.position.length / 3
    const rand = new Float32Array(count * 4).map(() => Math.random())
    g.setAttribute('position', new BufferAttribute(cloud.position, 3))
    g.setAttribute('normal', new BufferAttribute(cloud.normal, 3))
    g.setAttribute('aColor', new BufferAttribute(cloud.color, 3))
    g.setAttribute('aRand', new BufferAttribute(rand, 4))
    const points = new Points(g, new ShaderMaterial({
      uniforms, vertexShader: pointsVertex, fragmentShader: pointsFragment, transparent: true, depthTest: false,
    }))
    points.frustumCulled = false
    points.renderOrder = 2
    scene.add(points)
  }

  let ready = !portrait
  if (portrait) {
    new TextureLoader().load(portrait, (tex) => {
      tex.colorSpace = SRGBColorSpace
      const img = tex.image as HTMLImageElement
      const aspect = img.width / img.height
      const g = new PlaneGeometry(aspect, 1, 48, 48)
      const p = g.attributes.position, uv = g.attributes.uv
      for (let i = 0; i < p.count; i++) p.setZ(i, domeZ(uv.getX(i), uv.getY(i)))
      const mesh = new Mesh(g, new ShaderMaterial({
        uniforms: { ...uniforms, uMap: { value: tex } }, transparent: true, depthTest: false,
        vertexShader: /* glsl */ `${TURN} varying vec2 vUv;
          void main() { vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(uCenter + turn() * (position * uScale), 1.); }`,
        fragmentShader: /* glsl */ `uniform sampler2D uMap; uniform float uMorph, uAlpha; varying vec2 vUv;
          float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
          void main() {
            vec4 c = texture2D(uMap, vUv);
            float keep = step(uMorph * 2.6, h(floor(vUv * 260.)) + .001);
            gl_FragColor = vec4(c.rgb, c.a * keep * uAlpha);
            #include <colorspace_fragment>
          }`,
      }))
      mesh.frustumCulled = false
      mesh.renderOrder = 1
      scene.add(mesh)
      uniforms.uPhoto.value = 1
      addCloud(photoCloud(img, small ? 16000 : 42000))
      ready = true
    })
  } else {
    // A dark core keeps the headline from showing through the scan lines.
    const g = new PlaneGeometry(1, 1, 64, 90)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const v = bustAt(-0.5 + (p.getY(i) + 0.5) * 0.898, -p.getX(i) * Math.PI * 2).multiply(new Vector3(0.985, 1, 0.985))
      p.setXYZ(i, v.x, v.y, v.z)
    }
    const core = new Mesh(g, new ShaderMaterial({
      uniforms, transparent: true, depthTest: false, side: DoubleSide,
      vertexShader: /* glsl */ `${TURN} void main() { gl_Position = projectionMatrix * viewMatrix * vec4(uCenter + turn() * (position * uScale), 1.); }`,
      fragmentShader: /* glsl */ `uniform float uMorph, uAlpha;
        void main() { gl_FragColor = vec4(.0274, .098, .1098, uAlpha * (1. - smoothstep(0., .25, uMorph))); }`,
    }))
    core.frustumCulled = false
    scene.add(core)
    addCloud(small ? bust(110, 700) : bust(180, 1250))
  }

  const resize = () => {
    const w = document.documentElement.clientWidth, h = innerHeight
    const dpr = Math.min(devicePixelRatio, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.fov = (2 * Math.atan(h / 2 / CAMERA_Z) * 180) / Math.PI
    camera.updateProjectionMatrix()
    uniforms.uView.value.set(w, h)
    uniforms.uSize.value = (small ? 2.1 : 2.5) * dpr
  }
  resize()

  const mouse = { x: 0, y: 0 }
  const move = (e: PointerEvent) => {
    mouse.x = (e.clientX / innerWidth) * 2 - 1
    mouse.y = (e.clientY / innerHeight) * 2 - 1
  }
  addEventListener('resize', resize)
  if (!calm) addEventListener('pointermove', move, { passive: true })

  const find = (s: string) => document.querySelector<HTMLElement>(s)
  let frame = 0, last = performance.now(), intro = calm ? 0 : 1
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick)
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const hero = find('[data-figure="hero"]'), about = find('[data-figure="about"]')
    const contact = find('[data-figure="contact"]'), line = find('[data-stream]')
    if (!hero || !ready) return
    const w = uniforms.uView.value.x, h = uniforms.uView.value.y
    const box = (el: HTMLElement) => {
      const r = el.getBoundingClientRect()
      return { x: r.left + r.width / 2 - w / 2, y: h / 2 - (r.top + r.height / 2), s: r.height, top: r.top, bottom: r.bottom }
    }
    let at = box(hero), lean = 0, morph = 0, gone = false
    if (about?.offsetHeight) {
      const b = box(about)
      const t = smooth(h, h * 0.12, b.top)
      at = { ...at, x: mix(at.x, b.x, t), y: mix(at.y, b.y, t), s: mix(at.s, b.s, t) }
      lean = t * 0.42
    }
    if (line) {
      const r = line.getBoundingClientRect()
      morph = small ? smooth(h * 0.85, h * 0.4, r.top) : smooth(h * 1.02, h * 0.35, r.top)
      uniforms.uSpan.value.set(h / 2 - r.bottom, h / 2 - r.top)
      uniforms.uStreamX.value = r.left + r.width / 2 - w / 2
      gone = r.bottom < 0
    }
    if (contact) {
      const c = box(contact)
      if (c.top < h * 1.1) { at = c; lean = 0.42; morph = 1 - smooth(h, h * 0.4, c.top); gone = false }
    }
    // On load the figure assembles from scattered points.
    intro = Math.max(0, intro - dt / 1.6)
    morph = Math.max(morph, intro * intro * 0.9)
    canvas.style.visibility = gone ? 'hidden' : 'visible'
    if (gone) return
    const u = uniforms, k = 1 - Math.exp(-dt * 5)
    // A photo sits slightly low so its cut edge stays off screen when it turns.
    u.uCenter.value.set(at.x, at.y - (portrait && !small ? at.s * 0.04 : 0), 0)
    u.uScale.value = at.s
    u.uMorph.value = morph
    const reach = portrait ? 0.55 : 1
    u.uTurn.value.x += ((mouse.x * 0.55 + lean) * reach - u.uTurn.value.x) * k
    u.uTurn.value.y += (mouse.y * 0.22 * reach - u.uTurn.value.y) * k
    u.uAlpha.value += (1 - u.uAlpha.value) * k * 0.6
    if (!calm) u.uTime.value += dt
    renderer.render(scene, camera)
  }
  frame = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(frame)
    removeEventListener('resize', resize)
    removeEventListener('pointermove', move)
    renderer.dispose()
  }
}
