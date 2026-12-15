/* ==========================================================================
   1.5 ADANA TEMREN — 3D SCROLL-DRIVEN FORMULA STUDENT EXPERIENCE (React Port)
   Built with Three.js (Pinned 3D Viewport + Virtual Scroll Architecture)
   ========================================================================== */
import * as THREE from 'three'

// Math Helpers
const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
const lerp = (a, b, t) => a + (b - a) * t
const invLerp = (a, b, v) => clamp((v - a) / (b - a), 0, 1)
const smoothstep = (a, b, v) => {
  const x = invLerp(a, b, v)
  return x * x * (3 - 2 * x)
}

function createSafeWebGLRenderer(targetCanvas) {
  const configs = [
    { canvas: targetCanvas, antialias: true, alpha: true },
    { canvas: targetCanvas, antialias: false, alpha: true },
    { canvas: targetCanvas, antialias: false, alpha: false },
  ]
  for (const cfg of configs) {
    try {
      const r = new THREE.WebGLRenderer(cfg)
      if (r && r.getContext()) return r
    } catch {
      // try next config
    }
  }
  return null
}

/**
 * Initializes the full 3D Three.js scroll-driven homepage experience inside `rootEl`.
 * Returns a deterministic cleanup function for React unmount / StrictMode / route change.
 */
export function initHome3D({ rootEl, canvasHostEl, baseUrl = '/' }) {
  if (!rootEl || !canvasHostEl) return () => {}

  // Scope native scrollbar hiding strictly to the Home 3D route
  document.documentElement.classList.add('home-3d-active')

  // Create a fresh canvas element to avoid any WebGL/2D context collision across remounts
  const canvas = document.createElement('canvas')
  canvas.id = 'webgl-canvas'
  canvas.className = 'home3d-canvas'
  canvasHostEl.innerHTML = ''
  canvasHostEl.appendChild(canvas)

  // Scoped DOM References
  const $ = (sel) => rootEl.querySelector(sel)
  const scrollTrack = $('#scroll-track')

  // Hero & Morph Elements
  const stageHero = $('#stage-hero')
  const temrenBadge = $('#temren-badge')
  const digit1 = $('#digit-1')
  const digit5 = $('#digit-5')
  const dotAnchor = $('#dot-anchor')
  const heroAdana = $('#hero-adana')
  const wordTemren = $('#word-temren')
  const heroSub = $('#hero-sub')
  const heroCtas = $('#hero-ctas')
  const scrollIndicator = $('#scroll-indicator')
  const heroLines = $('#hero-lines')

  // Content Stage Layers
  const stageCar = $('#stage-car')
  const stageAbout = $('#stage-about')
  const stageCaptains = $('#stage-captains')

  // HUD Controls & Custom Formula Car Scrollbar
  const hudBottomBar = $('.hud-bottom-bar')
  const dockItems = Array.from(rootEl.querySelectorAll('.hud-dock-item'))
  const formulaScrollbar = $('#formula-scrollbar')
  const fscrollTrack = $('#fscroll-track')
  const fscrollRedTrail = $('#fscroll-red-trail')
  const fscrollCarThumb = $('#fscroll-car-thumb')
  const fscrollAfterburner = $('#fscroll-afterburner')
  const fscrollTrackChevrons = $('#fscroll-track-chevrons')

  const getTrackMaxScroll = () =>
    Math.max(
      1,
      scrollTrack ? scrollTrack.offsetHeight - window.innerHeight : 1
    )

  const getDocMaxScroll = () =>
    Math.max(1, document.documentElement.scrollHeight - window.innerHeight)

  // Track listeners for guaranteed teardown
  const cleanups = []
  const addListener = (target, event, handler, options) => {
    if (!target) return
    target.addEventListener(event, handler, options)
    cleanups.push(() => target.removeEventListener(event, handler, options))
  }

  // Smooth cubic programmatic scroll (cancels cleanly on user wheel/touch or unmount)
  let activeScrollAnimId = 0

  function cancelProgrammaticScroll() {
    if (activeScrollAnimId) {
      cancelAnimationFrame(activeScrollAnimId)
      activeScrollAnimId = 0
    }
  }

  addListener(window, 'wheel', cancelProgrammaticScroll, { passive: true })
  addListener(window, 'touchstart', cancelProgrammaticScroll, { passive: true })
  cleanups.push(cancelProgrammaticScroll)

  function smoothScrollTo(targetY, durationMs = 760) {
    cancelProgrammaticScroll()
    const startY = window.scrollY || window.pageYOffset || 0
    const clampedTarget = clamp(targetY, 0, getDocMaxScroll())
    const distance = clampedTarget - startY
    if (Math.abs(distance) < 1) return

    const startTime = performance.now()
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / durationMs)
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      window.scrollTo(0, startY + distance * eased)
      if (t < 1) {
        activeScrollAnimId = requestAnimationFrame(step)
      } else {
        activeScrollAnimId = 0
      }
    }
    activeScrollAnimId = requestAnimationFrame(step)
  }

  // Dock button smooth scroll navigation
  dockItems.forEach((btn) => {
    addListener(btn, 'click', () => {
      const targetProgress = parseFloat(btn.getAttribute('data-target') || '0')
      smoothScrollTo(targetProgress * getTrackMaxScroll(), 760)
    })
  })

  // Start-Grid Scroll Callout button
  if (scrollIndicator) {
    addListener(scrollIndicator, 'mousedown', (e) => {
      e.preventDefault()
    })
    addListener(scrollIndicator, 'click', (e) => {
      e.preventDefault()
      smoothScrollTo(0.39 * getTrackMaxScroll(), 780)
    })
  }

  // Interactive Custom Formula Car Scrollbar (Click & Drag to Drive!)
  if (formulaScrollbar && fscrollTrack && fscrollCarThumb) {
    let isDraggingScrollbar = false

    const scrollToPointerY = (clientY) => {
      const rect = fscrollTrack.getBoundingClientRect()
      const thumbH = fscrollCarThumb.offsetHeight || 56
      const maxTravel = Math.max(1, rect.height - thumbH)
      const ratio = clamp((clientY - rect.top - thumbH * 0.5) / maxTravel, 0, 1)
      window.scrollTo(0, ratio * getDocMaxScroll())
    }

    addListener(formulaScrollbar, 'pointerdown', (e) => {
      if (e.target && e.target.closest && e.target.closest('#scroll-indicator')) return
      cancelProgrammaticScroll()
      isDraggingScrollbar = true
      fscrollCarThumb.classList.add('dragging')
      try {
        formulaScrollbar.setPointerCapture(e.pointerId)
      } catch {
        // ignore
      }
      scrollToPointerY(e.clientY)
      e.preventDefault()
    })

    addListener(formulaScrollbar, 'pointermove', (e) => {
      if (!isDraggingScrollbar) return
      scrollToPointerY(e.clientY)
    })

    const stopDrag = (e) => {
      if (!isDraggingScrollbar) return
      isDraggingScrollbar = false
      fscrollCarThumb.classList.remove('dragging')
      try {
        formulaScrollbar.releasePointerCapture(e.pointerId)
      } catch {
        // ignore
      }
    }

    addListener(formulaScrollbar, 'pointerup', stopDrag)
    addListener(formulaScrollbar, 'pointercancel', stopDrag)
  }

  // ========================================================================
  // INITIALIZE THREE.JS 3D SCENE (Bulletproof WebGL + 2D Canvas Fallback)
  // ========================================================================
  const renderer = createSafeWebGLRenderer(canvas)
  const hasWebGL = Boolean(renderer)

  if (hasWebGL) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.18
  }

  const scene = new THREE.Scene()
  scene.fog = new THREE.FogExp2(0x080304, 0.022)

  const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    140
  )
  camera.position.set(0, 1.45, 7.2)
  camera.lookAt(0, 0.7, 0)

  // ======================================================================
  // LIGHTS (Formula Red #E8000D + Studio Rim Lighting)
  // ======================================================================
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.55)
  scene.add(ambientLight)

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.4)
  keyLight.position.set(5, 9, 8)
  scene.add(keyLight)

  const redRimLightLeft = new THREE.PointLight(0xe8000d, 3.8, 22)
  redRimLightLeft.position.set(-4.5, 2.2, 3.5)
  scene.add(redRimLightLeft)

  const redRimLightRight = new THREE.PointLight(0xe8000d, 3.8, 22)
  redRimLightRight.position.set(4.5, 2.2, 3.5)
  scene.add(redRimLightRight)

  const underglowLight = new THREE.PointLight(0xe8000d, 2.6, 8)
  underglowLight.position.set(0, 0.15, 0.5)
  scene.add(underglowLight)

  const wheelHeroLight = new THREE.PointLight(0xffffff, 2.8, 9)
  wheelHeroLight.position.set(0.6, 1.8, 5.4)
  scene.add(wheelHeroLight)

  // ======================================================================
  // SHARED MATERIALS (#0A0A0A, #141414, #E8000D, Metallic Chrome)
  // ======================================================================
  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x16161a,
    roughness: 0.32,
    metalness: 0.65,
  })

  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x35353e,
    roughness: 0.25,
    metalness: 0.88,
  })

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe6e6f0,
    roughness: 0.14,
    metalness: 0.95,
  })

  const brakeRotorMat = new THREE.MeshStandardMaterial({
    color: 0x90909c,
    roughness: 0.3,
    metalness: 0.85,
    side: THREE.DoubleSide,
  })

  const formulaRedMat = new THREE.MeshStandardMaterial({
    color: 0xe8000d,
    emissive: 0x550005,
    roughness: 0.22,
    metalness: 0.45,
  })

  const neonRedMat = new THREE.MeshBasicMaterial({
    color: 0xe8000d,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 1,
  })

  const glowWhiteMat = new THREE.MeshBasicMaterial({
    color: 0xf5f5f5,
    side: THREE.DoubleSide,
  })

  const tireRubberMat = new THREE.MeshStandardMaterial({
    color: 0x151519,
    roughness: 0.62,
    metalness: 0.12,
  })

  function createTireTreadTexture() {
    const c = document.createElement('canvas')
    c.width = 512
    c.height = 512
    const ctx = c.getContext('2d')

    ctx.fillStyle = '#17171c'
    ctx.fillRect(0, 0, 512, 512)

    ctx.fillStyle = '#09090c'
    ctx.fillRect(145, 0, 14, 512)
    ctx.fillRect(249, 0, 14, 512)
    ctx.fillRect(353, 0, 14, 512)

    ctx.strokeStyle = '#09090c'
    ctx.lineWidth = 8
    for (let y = -32; y < 544; y += 32) {
      ctx.beginPath()
      ctx.moveTo(24, y + 26)
      ctx.lineTo(256, y)
      ctx.lineTo(488, y + 26)
      ctx.stroke()
    }
    const tex = new THREE.CanvasTexture(c)
    tex.wrapS = THREE.RepeatWrapping
    tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(1, 3)
    return tex
  }

  const tireTreadSurfaceMat = new THREE.MeshStandardMaterial({
    map: createTireTreadTexture(),
    roughness: 0.58,
    metalness: 0.14,
  })

  // ======================================================================
  // BUILD CAD-GRADE 3D FORMULA WHEEL
  // ======================================================================
  function createFormulaWheel(radius = 0.46, width = 0.36) {
    const wheelRoot = new THREE.Group()
    const spinGroup = new THREE.Group()
    wheelRoot.add(spinGroup)

    const rimRadius = radius * 0.57

    const tireGeo = new THREE.CylinderGeometry(radius, radius, width * 0.86, 56, 1, true)
    tireGeo.rotateZ(Math.PI / 2)
    spinGroup.add(new THREE.Mesh(tireGeo, tireTreadSurfaceMat))

    const shoulderGeo = new THREE.TorusGeometry(radius * 0.87, radius * 0.13, 20, 56)
    shoulderGeo.rotateY(Math.PI / 2)
    const shoulderL = new THREE.Mesh(shoulderGeo, tireRubberMat)
    shoulderL.position.x = width * 0.38
    const shoulderR = shoulderL.clone()
    shoulderR.position.x = -width * 0.38
    spinGroup.add(shoulderL, shoulderR)

    const sidewallGeo = new THREE.RingGeometry(rimRadius, radius * 0.89, 56)
    for (const side of [-1, 1]) {
      const swMesh = new THREE.Mesh(sidewallGeo, tireRubberMat)
      swMesh.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2
      swMesh.position.x = side * (width * 0.495)
      spinGroup.add(swMesh)

      for (let a = 0; a < 4; a++) {
        const arcGeo = new THREE.RingGeometry(
          radius * 0.72,
          radius * 0.78,
          18,
          1,
          a * (Math.PI / 2) + 0.2,
          0.85
        )
        arcGeo.rotateY(side > 0 ? Math.PI / 2 : -Math.PI / 2)
        const arcMesh = new THREE.Mesh(arcGeo, a % 2 === 0 ? neonRedMat : glowWhiteMat)
        arcMesh.position.x = side * (width * 0.501)
        spinGroup.add(arcMesh)
      }

      const dishTorusGeo = new THREE.TorusGeometry(rimRadius * 0.98, 0.022, 14, 56)
      dishTorusGeo.rotateY(Math.PI / 2)
      const dishTorus = new THREE.Mesh(dishTorusGeo, chromeMat)
      dishTorus.position.x = side * (width * 0.485)
      spinGroup.add(dishTorus)
    }

    const outerDishGeo = new THREE.CylinderGeometry(
      rimRadius * 0.97,
      rimRadius * 0.92,
      width * 0.96,
      48,
      1,
      true
    )
    outerDishGeo.rotateZ(Math.PI / 2)
    spinGroup.add(new THREE.Mesh(outerDishGeo, chromeMat))

    const coreDiskGeo = new THREE.CircleGeometry(rimRadius * 0.92, 36)
    coreDiskGeo.rotateY(Math.PI / 2)
    spinGroup.add(
      new THREE.Mesh(
        coreDiskGeo,
        new THREE.MeshBasicMaterial({ color: 0x060608, side: THREE.DoubleSide })
      )
    )

    const rotorGeo = new THREE.RingGeometry(rimRadius * 0.34, rimRadius * 0.76, 40)
    rotorGeo.rotateY(Math.PI / 2)
    for (const side of [-1, 1]) {
      const rotorMesh = new THREE.Mesh(rotorGeo, brakeRotorMat)
      rotorMesh.position.x = side * (width * 0.22)
      spinGroup.add(rotorMesh)
    }

    const spokeCount = 12
    const spokeGeo = new THREE.BoxGeometry(0.026, rimRadius * 1.84, 0.024)
    for (let i = 0; i < spokeCount; i++) {
      const angle = (i / spokeCount) * Math.PI
      for (const side of [-1, 1]) {
        const spoke = new THREE.Mesh(spokeGeo, i % 3 === 0 ? formulaRedMat : darkMetalMat)
        spoke.position.x = side * (width * 0.39)
        spoke.rotation.x = angle
        spinGroup.add(spoke)
      }
    }

    const hubGeo = new THREE.CylinderGeometry(0.088, 0.088, width * 0.86, 24)
    hubGeo.rotateZ(Math.PI / 2)
    spinGroup.add(new THREE.Mesh(hubGeo, chromeMat))

    const nutGeo = new THREE.CylinderGeometry(0.048, 0.064, width * 0.94, 16)
    nutGeo.rotateZ(Math.PI / 2)
    spinGroup.add(new THREE.Mesh(nutGeo, formulaRedMat))

    const caliperGeo = new THREE.BoxGeometry(width * 0.52, 0.17, 0.1)
    const caliper = new THREE.Mesh(caliperGeo, formulaRedMat)
    caliper.position.set(0, 0.08, -0.12)
    wheelRoot.add(caliper)

    wheelRoot.userData.spinGroup = spinGroup
    return wheelRoot
  }

  // ======================================================================
  // PROCEDURAL LIVERY TEXTURES FOR "E01" FORMULA STUDENT CAR
  // ======================================================================
  function createNoseConeLiveryTexture() {
    const c = document.createElement('canvas')
    c.width = 1024
    c.height = 1024
    const ctx = c.getContext('2d')

    ctx.fillStyle = '#f4f4f6'
    ctx.fillRect(0, 0, 1024, 1024)

    ctx.fillStyle = '#0d0d12'
    ctx.beginPath()
    ctx.moveTo(350, 115)
    ctx.lineTo(674, 115)
    ctx.lineTo(640, 68)
    ctx.lineTo(384, 68)
    ctx.closePath()
    ctx.fill()
    ctx.strokeStyle = '#e8000d'
    ctx.lineWidth = 8
    ctx.stroke()
    ctx.fillStyle = '#e8000d'
    ctx.font = '900 40px "Montserrat", "Arial Black", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('M S A', 512, 92)

    ctx.fillStyle = '#111116'
    ctx.fillRect(140, 172, 744, 42)

    ctx.fillStyle = '#e8000d'
    ctx.beginPath()
    ctx.moveTo(50, 235)
    ctx.lineTo(974, 235)
    ctx.lineTo(974, 1024)
    ctx.lineTo(50, 1024)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = '#f4f4f6'
    ctx.beginPath()
    ctx.moveTo(0, 220)
    ctx.lineTo(135, 220)
    ctx.lineTo(65, 760)
    ctx.lineTo(0, 760)
    ctx.closePath()
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(1024, 220)
    ctx.lineTo(889, 220)
    ctx.lineTo(959, 760)
    ctx.lineTo(1024, 760)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = '#f4f4f6'
    ctx.beginPath()
    ctx.moveTo(120, 215)
    ctx.lineTo(904, 215)
    ctx.lineTo(548, 885)
    ctx.lineTo(476, 885)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = '#0d0d10'
    ctx.beginPath()
    ctx.moveTo(185, 220)
    ctx.lineTo(839, 220)
    ctx.lineTo(524, 795)
    ctx.lineTo(500, 795)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = '#f4f4f6'
    ctx.beginPath()
    ctx.moveTo(265, 215)
    ctx.lineTo(759, 215)
    ctx.lineTo(512, 665)
    ctx.closePath()
    ctx.fill()

    ctx.strokeStyle = 'rgba(15, 15, 20, 0.45)'
    ctx.lineWidth = 5
    ctx.beginPath()
    ctx.moveTo(95, 425)
    ctx.lineTo(929, 425)
    ctx.stroke()

    ctx.fillStyle = '#0a0a0d'
    ctx.font = '900 104px "Montserrat", "Arial Black", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('E 0 1', 512, 330)

    const tex = new THREE.CanvasTexture(c)
    tex.anisotropy = 4
    return tex
  }

  function createLaPasionWingTexture() {
    const c = document.createElement('canvas')
    c.width = 1024
    c.height = 256
    const ctx = c.getContext('2d')

    ctx.fillStyle = '#0b0b0e'
    ctx.fillRect(0, 0, 1024, 256)

    ctx.fillStyle = '#e8000d'
    ctx.fillRect(80, 224, 864, 18)

    ctx.fillStyle = '#f2f2f5'
    ctx.font = 'italic 800 112px "Montserrat", "Arial", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('"La Pasión"', 512, 122)

    const tex = new THREE.CanvasTexture(c)
    tex.anisotropy = 4
    return tex
  }

  function createEndplateE01Texture() {
    const c = document.createElement('canvas')
    c.width = 512
    c.height = 512
    const ctx = c.getContext('2d')

    ctx.fillStyle = '#0b0b0e'
    ctx.fillRect(0, 0, 512, 512)

    ctx.strokeStyle = '#e8000d'
    ctx.lineWidth = 14
    ctx.beginPath()
    ctx.moveTo(70, 395)
    ctx.lineTo(430, 330)
    ctx.stroke()

    ctx.fillStyle = '#f5f5f5'
    ctx.font = '900 140px "Montserrat", "Arial Black", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('E01', 256, 185)

    return new THREE.CanvasTexture(c)
  }

  function createHeadrestLogoTexture() {
    const c = document.createElement('canvas')
    c.width = 256
    c.height = 256
    const ctx = c.getContext('2d')

    ctx.fillStyle = '#0d0d10'
    ctx.fillRect(0, 0, 256, 256)

    ctx.fillStyle = '#e8000d'
    ctx.beginPath()
    ctx.moveTo(118, 42)
    ctx.lineTo(68, 128)
    ctx.lineTo(106, 128)
    ctx.lineTo(86, 212)
    ctx.lineTo(142, 134)
    ctx.lineTo(108, 134)
    ctx.lineTo(118, 95)
    ctx.lineTo(205, 124)
    ctx.lineTo(188, 138)
    ctx.lineTo(132, 138)
    ctx.closePath()
    ctx.fill()

    return new THREE.CanvasTexture(c)
  }

  function createSidePanelLiveryTexture() {
    const c = document.createElement('canvas')
    c.width = 1024
    c.height = 512
    const ctx = c.getContext('2d')

    ctx.fillStyle = '#f4f4f6'
    ctx.fillRect(0, 0, 1024, 512)

    ctx.fillStyle = '#e8000d'
    ctx.beginPath()
    ctx.moveTo(80, 485)
    ctx.quadraticCurveTo(420, 455, 860, 290)
    ctx.lineTo(920, 355)
    ctx.quadraticCurveTo(520, 495, 80, 512)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = '#101014'
    ctx.fillRect(0, 490, 1024, 22)

    const tex = new THREE.CanvasTexture(c)
    tex.anisotropy = 4
    return tex
  }

  const whiteBodyMat = new THREE.MeshStandardMaterial({
    color: 0xf2f2f5,
    roughness: 0.22,
    metalness: 0.15,
  })

  const sidePanelLiveryMat = new THREE.MeshStandardMaterial({
    map: createSidePanelLiveryTexture(),
    roughness: 0.24,
    metalness: 0.15,
  })

  const noseLiveryMat = new THREE.MeshStandardMaterial({
    map: createNoseConeLiveryTexture(),
    roughness: 0.22,
    metalness: 0.15,
  })

  const headrestLogoMat = new THREE.MeshStandardMaterial({
    map: createHeadrestLogoTexture(),
    roughness: 0.6,
    metalness: 0.1,
  })

  const glossBlackWingMat = new THREE.MeshStandardMaterial({
    color: 0x0b0b0e,
    roughness: 0.16,
    metalness: 0.55,
  })

  // ======================================================================
  // BUILD CAD-GRADE 3D FORMULA STUDENT CAR "E01"
  // ======================================================================
  const carRoot = new THREE.Group()
  scene.add(carRoot)

  const carBodyGroup = new THREE.Group()
  carRoot.add(carBodyGroup)

  // 1. THE MORPH WHEEL (Starts as "." dot in "1.5", docks onto Front-Left)
  const morphWheel = createFormulaWheel(0.45, 0.36)
  scene.add(morphWheel)

  const frontLeftWheelSocket = new THREE.Vector3(-1.05, 0.45, 1.38)
  const frontRightWheelSocket = new THREE.Vector3(1.05, 0.45, 1.38)
  const rearLeftWheelSocket = new THREE.Vector3(-1.08, 0.47, -1.48)
  const rearRightWheelSocket = new THREE.Vector3(1.08, 0.47, -1.48)

  const wheelFR = createFormulaWheel(0.45, 0.36)
  wheelFR.position.copy(frontRightWheelSocket)
  carBodyGroup.add(wheelFR)

  const wheelRL = createFormulaWheel(0.47, 0.4)
  wheelRL.position.copy(rearLeftWheelSocket)
  carBodyGroup.add(wheelRL)

  const wheelRR = createFormulaWheel(0.47, 0.4)
  wheelRR.position.copy(rearRightWheelSocket)
  carBodyGroup.add(wheelRR)

  function createAirfoilGeometry(span, chord, thickness, camber = 0.04) {
    const shape = new THREE.Shape()
    const steps = 18
    shape.moveTo(0, 0)
    for (let i = 1; i <= steps; i++) {
      const t = i / steps
      const x = -t * chord
      const yt =
        5 *
        thickness *
        (0.2969 * Math.sqrt(t) -
          0.126 * t -
          0.3516 * t * t +
          0.2843 * t * t * t -
          0.1015 * Math.pow(t, 4))
      const yc = camber * 4 * t * (1 - t)
      shape.lineTo(x, yc + yt)
    }
    for (let i = steps - 1; i >= 0; i--) {
      const t = i / steps
      const x = -t * chord
      const yt =
        5 *
        thickness *
        (0.2969 * Math.sqrt(t) -
          0.126 * t -
          0.3516 * t * t +
          0.2843 * t * t * t -
          0.1015 * Math.pow(t, 4))
      const yc = camber * 4 * t * (1 - t)
      shape.lineTo(x, yc - yt * 0.65)
    }
    shape.closePath()

    const geo = new THREE.ExtrudeGeometry(shape, {
      steps: 1,
      depth: span,
      bevelEnabled: false,
    })
    geo.rotateY(-Math.PI / 2)
    geo.translate(span * 0.5, 0, chord * 0.5)
    return geo
  }

  // 2. WATERTIGHT 3D LOFTED MONOCOQUE & NOSE CONE
  function createSolidNoseConeMesh() {
    const group = new THREE.Group()
    const segZ = 52
    const segX = 32

    const topGeo = new THREE.PlaneGeometry(0.84, 1.88, segX, segZ)
    const pos = topGeo.attributes.position

    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i) / 0.42
      const py = pos.getY(i)
      const normZ = clamp((0.94 - py) / 1.88, 0, 1)

      let worldZ, halfW, topDeckY
      const bottomChinY = lerp(0.17, 0.14, normZ)

      if (normZ <= 0.16) {
        const t1 = normZ / 0.16
        worldZ = lerp(0.24, 0.56, t1)
        halfW = lerp(0.42, 0.4, t1)
        topDeckY = lerp(0.82, 0.92, Math.sin(t1 * Math.PI * 0.75))
      } else if (normZ <= 0.23) {
        const t2 = (normZ - 0.16) / 0.07
        worldZ = lerp(0.56, 0.68, t2)
        halfW = lerp(0.4, 0.39, t2)
        topDeckY = lerp(0.89, 0.82, Math.sin(t2 * Math.PI * 0.5))
      } else if (normZ <= 0.45) {
        const t3 = (normZ - 0.23) / 0.22
        worldZ = lerp(0.68, 1.12, t3)
        halfW = lerp(0.39, 0.36, t3)
        topDeckY = lerp(0.83, 0.72, Math.pow(t3, 1.15))
      } else if (normZ <= 0.84) {
        const t4 = (normZ - 0.45) / 0.39
        worldZ = lerp(1.12, 1.94, t4)
        halfW = lerp(0.36, 0.25, t4) + Math.sin(t4 * Math.PI) * 0.02
        topDeckY = lerp(0.72, 0.38, t4) + Math.sin(t4 * Math.PI) * 0.045
      } else {
        const t5 = (normZ - 0.84) / 0.16
        const snoutAngle = t5 * Math.PI * 0.5
        worldZ = 1.94 + Math.sin(snoutAngle) * 0.14
        halfW = lerp(0.25, 0.21, Math.pow(t5, 1.5))
        topDeckY = bottomChinY + Math.cos(snoutAngle) * (0.38 - bottomChinY)
      }

      const absU = Math.abs(u)
      let worldX, worldY
      if (absU <= 0.64) {
        const deckU = u / 0.64
        worldX = deckU * halfW * 0.92
        const crownArch =
          lerp(0.038, 0.018, normZ) * (1 - smoothstep(0.84, 1.0, normZ) * 0.8)
        worldY = topDeckY - Math.pow(Math.abs(deckU), 2.4) * crownArch
      } else {
        const sideT = (absU - 0.64) / 0.36
        const crownArch =
          lerp(0.038, 0.018, normZ) * (1 - smoothstep(0.84, 1.0, normZ) * 0.8)
        const shoulderY = Math.max(bottomChinY, topDeckY - crownArch)
        worldX =
          Math.sign(u) *
          halfW *
          (0.92 + Math.sin(Math.min(1, sideT * 2.2) * Math.PI * 0.5) * 0.08)
        worldY = lerp(shoulderY, bottomChinY, Math.pow(sideT, 0.88))
      }

      pos.setXYZ(i, worldX, worldY, worldZ)
    }
    topGeo.computeVertexNormals()
    group.add(new THREE.Mesh(topGeo, noseLiveryMat))

    const underNoseGeo = new THREE.PlaneGeometry(0.55, 1.84, 8, 18)
    const uPos = underNoseGeo.attributes.position
    for (let i = 0; i < uPos.count; i++) {
      const u = uPos.getX(i) / 0.275
      const py = uPos.getY(i)
      const normZ = clamp((0.92 - py) / 1.84, 0, 1)
      const worldZ = lerp(0.24, 2.06, normZ)
      const halfW = lerp(0.42, 0.21, normZ)
      const bottomChinY = lerp(0.17, 0.14, normZ)
      uPos.setXYZ(i, u * halfW, bottomChinY, worldZ)
    }
    underNoseGeo.computeVertexNormals()
    group.add(
      new THREE.Mesh(
        underNoseGeo,
        new THREE.MeshStandardMaterial({
          color: 0x111115,
          roughness: 0.4,
          side: THREE.DoubleSide,
        })
      )
    )

    for (const side of [-1, 1]) {
      const rodStart = new THREE.Vector3(side * 0.27, 0.36, 1.62)
      const rodEnd = new THREE.Vector3(side * 0.3, 0.14, 2.02)
      const rLen = rodStart.distanceTo(rodEnd)
      const rodGeo = new THREE.CylinderGeometry(0.01, 0.01, rLen, 8)
      rodGeo.rotateZ(Math.PI / 2)
      const rod = new THREE.Mesh(rodGeo, chromeMat)
      rod.position.copy(rodStart).add(rodEnd).multiplyScalar(0.5)
      rod.lookAt(rodEnd)
      rod.rotateY(Math.PI / 2)
      group.add(rod)
    }

    return group
  }

  carBodyGroup.add(createSolidNoseConeMesh())

  // 3. MONOCOQUE SIDE BODYWORK
  const tubMaterials = [
    sidePanelLiveryMat,
    sidePanelLiveryMat,
    whiteBodyMat,
    glossBlackWingMat,
    whiteBodyMat,
    glossBlackWingMat,
  ]
  const bodySideGeo = new THREE.BoxGeometry(0.84, 0.62, 1.02, 12, 10, 18)
  const bsPos = bodySideGeo.attributes.position
  for (let i = 0; i < bsPos.count; i++) {
    let vx = bsPos.getX(i)
    let vy = bsPos.getY(i)
    let vz = bsPos.getZ(i)

    if (vz < -0.25 && vy > -0.1) {
      vz += ((vy + 0.1) / 0.42) * 0.14
    }
    if (vy > 0.05) {
      const sillCurve = Math.sin(clamp((vz + 0.42) / 0.84, 0, 1) * Math.PI)
      vy -= sillCurve * 0.15
    }
    const heightNorm = (vy + 0.31) / 0.62
    vx *= 0.94 + Math.sin(clamp(heightNorm, 0, 1) * Math.PI) * 0.08

    bsPos.setXYZ(i, vx, vy, vz)
  }
  bodySideGeo.computeVertexNormals()
  const tubMesh = new THREE.Mesh(bodySideGeo, tubMaterials)
  tubMesh.position.set(0, 0.48, 0.02)
  carBodyGroup.add(tubMesh)

  const undertrayFloor = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.028, 1.95),
    glossBlackWingMat
  )
  undertrayFloor.position.set(0, 0.165, -0.22)
  carBodyGroup.add(undertrayFloor)

  // 4. COCKPIT INTERIOR
  const cockpitCavity = new THREE.Mesh(
    new THREE.BoxGeometry(0.66, 0.36, 0.78),
    glossBlackWingMat
  )
  cockpitCavity.position.set(0, 0.6, -0.04)
  carBodyGroup.add(cockpitCavity)

  const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.48, 0.07), carbonMat)
  seatBack.position.set(0, 0.76, -0.38)
  seatBack.rotation.x = -0.2
  carBodyGroup.add(seatBack)

  const steeringCol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.022, 0.38, 10),
    darkMetalMat
  )
  steeringCol.rotation.x = Math.PI / 2 - 0.32
  steeringCol.position.set(0, 0.8, 0.25)
  carBodyGroup.add(steeringCol)

  const steeringRim = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.02, 10, 24), carbonMat)
  steeringRim.position.set(0, 0.84, 0.12)
  steeringRim.rotation.x = -0.32
  carBodyGroup.add(steeringRim)

  const steeringDash = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.08, 0.024),
    formulaRedMat
  )
  steeringDash.position.set(0, 0.84, 0.12)
  steeringDash.rotation.x = -0.32
  carBodyGroup.add(steeringDash)

  for (const side of [-1, 1]) {
    const shockGroup = new THREE.Group()
    shockGroup.position.set(side * 0.17, 0.845, 0.62)
    shockGroup.rotation.z = side * 0.14
    shockGroup.rotation.y = side * -0.18
    carBodyGroup.add(shockGroup)

    const springCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.24, 14),
      glossBlackWingMat
    )
    springCyl.rotation.z = Math.PI / 2
    shockGroup.add(springCyl)

    const damperRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 0.32, 10),
      chromeMat
    )
    damperRod.rotation.z = Math.PI / 2
    shockGroup.add(damperRod)
  }

  // 5. REAR TUBULAR SPACEFRAME
  const rearEngineBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.42, 0.72),
    glossBlackWingMat
  )
  rearEngineBlock.position.set(0, 0.43, -1.12)
  carBodyGroup.add(rearEngineBlock)

  for (const side of [-1, 1]) {
    const frameTubes = [
      [new THREE.Vector3(side * 0.35, 0.74, -0.42), new THREE.Vector3(side * 0.33, 0.64, -1.44)],
      [new THREE.Vector3(side * 0.37, 0.24, -0.42), new THREE.Vector3(side * 0.33, 0.26, -1.44)],
      [new THREE.Vector3(side * 0.35, 0.74, -0.42), new THREE.Vector3(side * 0.33, 0.26, -1.44)],
      [new THREE.Vector3(side * 0.37, 0.24, -0.42), new THREE.Vector3(side * 0.34, 0.68, -0.96)],
    ]
    frameTubes.forEach(([p1, p2]) => {
      const len = p1.distanceTo(p2)
      const tGeo = new THREE.CylinderGeometry(0.02, 0.02, len, 10)
      tGeo.rotateZ(Math.PI / 2)
      const tMesh = new THREE.Mesh(tGeo, glossBlackWingMat)
      tMesh.position.copy(p1).add(p2).multiplyScalar(0.5)
      tMesh.lookAt(p2)
      tMesh.rotateY(Math.PI / 2)
      carBodyGroup.add(tMesh)
    })
  }

  // 6. MULTI-ELEMENT CARBON FRONT WING
  const fwGroup = new THREE.Group()
  fwGroup.position.set(0, 0.12, 1.98)
  carBodyGroup.add(fwGroup)

  const fwMainGeo = createAirfoilGeometry(2.12, 0.44, 0.042, 0.03)
  const fwMain = new THREE.Mesh(fwMainGeo, glossBlackWingMat)
  fwMain.rotation.x = 0.08
  fwGroup.add(fwMain)

  const fwEpShape = new THREE.Shape()
  fwEpShape.moveTo(-0.34, -0.02)
  fwEpShape.lineTo(0.34, -0.02)
  fwEpShape.quadraticCurveTo(0.36, 0.18, 0.22, 0.28)
  fwEpShape.lineTo(-0.34, 0.34)
  fwEpShape.closePath()
  const fwEpGeo = new THREE.ExtrudeGeometry(fwEpShape, {
    steps: 1,
    depth: 0.028,
    bevelEnabled: false,
  })
  fwEpGeo.rotateY(Math.PI / 2)

  const cascadeFlapGeo1 = createAirfoilGeometry(0.73, 0.2, 0.028, 0.045)
  const cascadeFlapGeo2 = createAirfoilGeometry(0.73, 0.17, 0.025, 0.05)
  const cascadeFlapGeo3 = createAirfoilGeometry(0.73, 0.14, 0.022, 0.055)

  for (const side of [-1, 1]) {
    const innerPlate = new THREE.Mesh(fwEpGeo, glossBlackWingMat)
    innerPlate.position.set(side * 0.29 - 0.014, 0, 0)
    innerPlate.scale.set(1, 0.82, 0.88)
    fwGroup.add(innerPlate)

    const outerPlate = new THREE.Mesh(fwEpGeo, glossBlackWingMat)
    outerPlate.position.set(side * 1.06 - 0.014, 0, 0)
    fwGroup.add(outerPlate)

    const footPlate = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.018, 0.68), glossBlackWingMat)
    footPlate.position.set(side * 1.08, -0.015, 0)
    fwGroup.add(footPlate)

    const outerTrim = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.022, 0.68), formulaRedMat)
    outerTrim.position.set(side * 1.06, -0.018, 0)
    fwGroup.add(outerTrim)

    const flap1 = new THREE.Mesh(cascadeFlapGeo1, glossBlackWingMat)
    flap1.position.set(side * 0.675, 0.075, -0.04)
    flap1.rotation.x = 0.24

    const flap2 = new THREE.Mesh(cascadeFlapGeo2, glossBlackWingMat)
    flap2.position.set(side * 0.675, 0.145, -0.14)
    flap2.rotation.x = 0.4

    const flap3 = new THREE.Mesh(cascadeFlapGeo3, glossBlackWingMat)
    flap3.position.set(side * 0.675, 0.215, -0.23)
    flap3.rotation.x = 0.56

    fwGroup.add(flap1, flap2, flap3)

    const sepRib = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.22, 0.36), chromeMat)
    sepRib.position.set(side * 0.675, 0.11, -0.1)
    sepRib.rotation.x = 0.32
    fwGroup.add(sepRib)
  }

  // 7. MAIN ROLL HOOP + HEADREST
  const rollHoopCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.38, 0.72, -0.38),
    new THREE.Vector3(-0.33, 1.32, -0.42),
    new THREE.Vector3(-0.18, 1.82, -0.46),
    new THREE.Vector3(0.0, 1.94, -0.47),
    new THREE.Vector3(0.18, 1.82, -0.46),
    new THREE.Vector3(0.33, 1.32, -0.42),
    new THREE.Vector3(0.38, 0.72, -0.38),
  ])
  const rollHoopGeo = new THREE.TubeGeometry(rollHoopCurve, 36, 0.036, 14, false)
  carBodyGroup.add(new THREE.Mesh(rollHoopGeo, glossBlackWingMat))

  for (const side of [-1, 1]) {
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.046, 0.046, 0.26, 16),
      whiteBodyMat
    )
    collar.position.set(side * 0.34, 1.15, -0.41)
    collar.rotation.z = side * 0.18
    carBodyGroup.add(collar)

    const braceStart = new THREE.Vector3(side * 0.24, 1.68, -0.46)
    const braceEnd = new THREE.Vector3(side * 0.32, 0.72, -1.46)
    const bLen = braceStart.distanceTo(braceEnd)
    const braceGeo = new THREE.CylinderGeometry(0.022, 0.022, bLen, 10)
    braceGeo.rotateZ(Math.PI / 2)
    const brace = new THREE.Mesh(braceGeo, glossBlackWingMat)
    brace.position.copy(braceStart).add(braceEnd).multiplyScalar(0.5)
    brace.lookAt(braceEnd)
    brace.rotateY(Math.PI / 2)
    carBodyGroup.add(brace)
  }

  const crossBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.024, 0.66, 12),
    glossBlackWingMat
  )
  crossBar.rotation.z = Math.PI / 2
  crossBar.position.set(0, 1.32, -0.43)
  carBodyGroup.add(crossBar)

  const headrestMaterials = [
    glossBlackWingMat,
    glossBlackWingMat,
    glossBlackWingMat,
    glossBlackWingMat,
    headrestLogoMat,
    glossBlackWingMat,
  ]
  const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.07), headrestMaterials)
  headrest.position.set(0, 1.34, -0.4)
  carBodyGroup.add(headrest)

  // 8. DOUBLE-WISHBONE SUSPENSION + UPRIGHTS
  function addFSSuspensionArms(wheelPos, chassisZ, isFront) {
    const side = Math.sign(wheelPos.x)
    const uprightX = wheelPos.x - side * 0.16

    const upright = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.26, 0.13), darkMetalMat)
    upright.position.set(uprightX, wheelPos.y, wheelPos.z)
    carBodyGroup.add(upright)

    const innerChassisX = isFront ? side * 0.18 : side * 0.26
    const yOffsets = isFront ? [-0.13, 0.04] : [-0.12, 0.11]

    for (const yOff of yOffsets) {
      for (const zSpread of [-0.2, 0.18]) {
        const start = new THREE.Vector3(innerChassisX, wheelPos.y + yOff * 0.85, chassisZ + zSpread)
        const end = new THREE.Vector3(uprightX, wheelPos.y + yOff, wheelPos.z)
        const len = start.distanceTo(end)
        const tubeGeo = new THREE.CylinderGeometry(0.014, 0.014, len, 10)
        tubeGeo.rotateZ(Math.PI / 2)
        const tube = new THREE.Mesh(tubeGeo, glossBlackWingMat)
        tube.position.copy(start).add(end).multiplyScalar(0.5)
        tube.lookAt(end)
        tube.rotateY(Math.PI / 2)
        carBodyGroup.add(tube)
      }
    }

    const tieStart = new THREE.Vector3(innerChassisX, wheelPos.y - 0.03, chassisZ - 0.06)
    const tieEnd = new THREE.Vector3(uprightX, wheelPos.y - 0.03, wheelPos.z - 0.06)
    const tieLen = tieStart.distanceTo(tieEnd)
    const tieGeo = new THREE.CylinderGeometry(0.012, 0.012, tieLen, 8)
    tieGeo.rotateZ(Math.PI / 2)
    const tieRod = new THREE.Mesh(tieGeo, chromeMat)
    tieRod.position.copy(tieStart).add(tieEnd).multiplyScalar(0.5)
    tieRod.lookAt(tieEnd)
    tieRod.rotateY(Math.PI / 2)
    carBodyGroup.add(tieRod)

    const rockerZ = isFront ? 0.66 : -1.32
    const rockerY = isFront ? 0.8 : 0.72
    const rockerX = isFront ? side * 0.25 : side * 0.3
    const pStart = new THREE.Vector3(rockerX, rockerY, rockerZ)
    const pEnd = new THREE.Vector3(uprightX, wheelPos.y - 0.11, wheelPos.z)
    const pLen = pStart.distanceTo(pEnd)
    const pushGeo = new THREE.CylinderGeometry(0.015, 0.015, pLen, 10)
    pushGeo.rotateZ(Math.PI / 2)
    const pushrod = new THREE.Mesh(pushGeo, glossBlackWingMat)
    pushrod.position.copy(pStart).add(pEnd).multiplyScalar(0.5)
    pushrod.lookAt(pEnd)
    pushrod.rotateY(Math.PI / 2)
    carBodyGroup.add(pushrod)

    const clevis = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), formulaRedMat)
    clevis.position.copy(pStart)
    carBodyGroup.add(clevis)
  }

  addFSSuspensionArms(frontLeftWheelSocket, 1.32, true)
  addFSSuspensionArms(frontRightWheelSocket, 1.32, true)
  addFSSuspensionArms(rearLeftWheelSocket, -1.44, false)
  addFSSuspensionArms(rearRightWheelSocket, -1.44, false)

  // 9. FORMULA STUDENT REAR WING
  const rwGroup = new THREE.Group()
  rwGroup.position.set(0, 1.5, -1.04)
  carBodyGroup.add(rwGroup)

  const rwSpan = 1.16
  const rwMain = new THREE.Mesh(
    createAirfoilGeometry(rwSpan, 0.38, 0.045, 0.045),
    glossBlackWingMat
  )
  rwMain.rotation.x = 0.18
  rwGroup.add(rwMain)

  const rwFlap1 = new THREE.Mesh(
    createAirfoilGeometry(rwSpan - 0.02, 0.24, 0.034, 0.055),
    glossBlackWingMat
  )
  rwFlap1.position.set(0, 0.16, -0.15)
  rwFlap1.rotation.x = 0.42
  rwGroup.add(rwFlap1)

  const rwFlap2 = new THREE.Mesh(
    createAirfoilGeometry(rwSpan - 0.02, 0.18, 0.028, 0.055),
    glossBlackWingMat
  )
  rwFlap2.position.set(0, 0.3, -0.26)
  rwFlap2.rotation.x = 0.64
  rwGroup.add(rwFlap2)

  const laPasionMat = new THREE.MeshStandardMaterial({
    map: createLaPasionWingTexture(),
    roughness: 0.25,
    metalness: 0.2,
  })
  const laPasionPlaneFront = new THREE.Mesh(new THREE.PlaneGeometry(rwSpan - 0.04, 0.2), laPasionMat)
  laPasionPlaneFront.position.set(0, 0.27, -0.2)
  laPasionPlaneFront.rotation.x = -0.35
  rwGroup.add(laPasionPlaneFront)

  const laPasionPlaneRear = new THREE.Mesh(new THREE.PlaneGeometry(rwSpan - 0.04, 0.2), laPasionMat)
  laPasionPlaneRear.position.set(0, 0.29, -0.3)
  laPasionPlaneRear.rotation.y = Math.PI
  laPasionPlaneRear.rotation.x = 0.55
  rwGroup.add(laPasionPlaneRear)

  const rwEpShape = new THREE.Shape()
  rwEpShape.moveTo(-0.34, 0.36)
  rwEpShape.lineTo(0.22, 0.36)
  rwEpShape.lineTo(0.22, -0.06)
  rwEpShape.quadraticCurveTo(0.22, -0.26, 0.0, -0.26)
  rwEpShape.lineTo(-0.34, -0.22)
  rwEpShape.closePath()

  const rwEpExtrudeGeo = new THREE.ExtrudeGeometry(rwEpShape, {
    steps: 1,
    depth: 0.024,
    bevelEnabled: false,
  })
  rwEpExtrudeGeo.rotateY(Math.PI / 2)

  const epDecalMat = new THREE.MeshStandardMaterial({
    map: createEndplateE01Texture(),
    roughness: 0.25,
    transparent: true,
  })

  for (const side of [-1, 1]) {
    const rwEpMesh = new THREE.Mesh(rwEpExtrudeGeo, glossBlackWingMat)
    rwEpMesh.position.set(side * (rwSpan * 0.5) - 0.012, 0, 0)
    rwGroup.add(rwEpMesh)

    const epDecal = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), epDecalMat)
    epDecal.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2
    epDecal.position.set(side * (rwSpan * 0.5 + 0.014), 0.06, -0.05)
    rwGroup.add(epDecal)

    const mountPairs = [
      [new THREE.Vector3(side * 0.26, 0.02, 0.1), new THREE.Vector3(side * 0.25, 0.04, 0.58)],
      [new THREE.Vector3(side * 0.26, -0.08, -0.05), new THREE.Vector3(side * 0.32, -0.74, -0.32)],
    ]
    mountPairs.forEach(([sStart, sEnd]) => {
      const sLen = sStart.distanceTo(sEnd)
      const strutGeo = new THREE.CylinderGeometry(0.018, 0.018, sLen, 10)
      strutGeo.rotateZ(Math.PI / 2)
      const strut = new THREE.Mesh(strutGeo, glossBlackWingMat)
      strut.position.copy(sStart).add(sEnd).multiplyScalar(0.5)
      strut.lookAt(sEnd)
      strut.rotateY(Math.PI / 2)
      rwGroup.add(strut)
    })
  }

  // 10. REAR CARBON DIFFUSER & FIA LED RAIN LIGHT
  const rearDiffuserGroup = new THREE.Group()
  rearDiffuserGroup.position.set(0, 0.22, -1.5)
  carBodyGroup.add(rearDiffuserGroup)

  const diffuserMain = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.03, 0.36), glossBlackWingMat)
  diffuserMain.rotation.x = 0.22
  rearDiffuserGroup.add(diffuserMain)

  for (const sx of [-0.41, -0.14, 0.14, 0.41]) {
    const strake = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.13, 0.34), glossBlackWingMat)
    strake.position.set(sx, -0.04, -0.02)
    rearDiffuserGroup.add(strake)
  }

  const rainLightHousing = new THREE.Mesh(
    new THREE.BoxGeometry(0.075, 0.15, 0.045),
    glossBlackWingMat
  )
  rainLightHousing.position.set(0, 0.3, -0.05)
  rearDiffuserGroup.add(rainLightHousing)

  const fiaRainLightMesh = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.125, 0.02), neonRedMat)
  fiaRainLightMesh.position.set(0, 0.3, -0.078)
  rearDiffuserGroup.add(fiaRainLightMesh)

  // ======================================================================
  // 3D "TEMREN" ARROWHEADS STREAMING IN BACKGROUND + CREST
  // ======================================================================
  function createTemrenArrowGeometry(scale = 1) {
    const shape = new THREE.Shape()
    shape.moveTo(0, 1.35 * scale)
    shape.lineTo(0.55 * scale, -0.65 * scale)
    shape.lineTo(0.18 * scale, -0.32 * scale)
    shape.lineTo(0.12 * scale, -1.05 * scale)
    shape.lineTo(-0.12 * scale, -1.05 * scale)
    shape.lineTo(-0.18 * scale, -0.32 * scale)
    shape.lineTo(-0.55 * scale, -0.65 * scale)
    shape.closePath()

    const geo = new THREE.ExtrudeGeometry(shape, {
      steps: 1,
      depth: 0.08 * scale,
      bevelEnabled: true,
      bevelThickness: 0.04 * scale,
      bevelSize: 0.04 * scale,
      bevelSegments: 2,
    })
    geo.center()
    geo.rotateX(Math.PI / 2)
    return geo
  }

  const temrenArrowGeo = createTemrenArrowGeometry(0.55)
  const temrenEdgesGeo = new THREE.EdgesGeometry(temrenArrowGeo)
  const redLineMat = new THREE.LineBasicMaterial({
    color: 0xe8000d,
    transparent: true,
    opacity: 0.85,
  })

  const arrowStreamGroup = new THREE.Group()
  scene.add(arrowStreamGroup)

  const ARROW_COUNT = 44
  const arrows = []

  for (let i = 0; i < ARROW_COUNT; i++) {
    const arrowUnit = new THREE.Group()

    const body = new THREE.Mesh(temrenArrowGeo, i % 3 === 0 ? formulaRedMat : carbonMat)
    const wire = new THREE.LineSegments(temrenEdgesGeo, redLineMat)
    arrowUnit.add(body, wire)

    const tailLen = 2.4 + (i % 4) * 0.9
    const tailGeo = new THREE.CylinderGeometry(0.005, 0.028, tailLen, 6)
    tailGeo.rotateX(Math.PI / 2)
    const tailMesh = new THREE.Mesh(tailGeo, neonRedMat)
    tailMesh.position.z = -tailLen * 0.55
    arrowUnit.add(tailMesh)

    const archT = i / ARROW_COUNT
    const angle = lerp(-0.22, Math.PI + 0.22, (i % 11) / 10) + (i % 3) * 0.08
    const radius = 4.4 + (i % 5) * 1.45
    const x = Math.cos(angle) * radius * 1.25
    let y = Math.max(0.75, Math.sin(angle) * radius * 0.72 + 1.35)

    if (Math.abs(x) < 3.6 && y < 3.35) {
      y = 3.35 + (i % 4) * 0.55
    }
    const z = -6 - archT * 56

    arrowUnit.position.set(x, y, z)
    const s = 0.55 + (i % 4) * 0.25
    arrowUnit.scale.set(s, s, s)

    arrowStreamGroup.add(arrowUnit)
    arrows.push({
      mesh: arrowUnit,
      baseX: x,
      baseY: y,
      speed: 14 + (i % 7) * 3.2,
      rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.6 + (i % 4) * 0.3),
      phase: i * 0.7,
    })
  }

  const crestGroup = new THREE.Group()
  crestGroup.position.set(0, 2.1, -9.5)
  scene.add(crestGroup)

  const bigCrestGeo = createTemrenArrowGeometry(3.4)
  const bigCrestWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(bigCrestGeo),
    new THREE.LineBasicMaterial({ color: 0xe8000d, transparent: true, opacity: 0.42 })
  )
  bigCrestWire.rotation.x = -Math.PI / 2
  crestGroup.add(bigCrestWire)
  bigCrestGeo.dispose()

  const innerCrestGeo = createTemrenArrowGeometry(2.2)
  const innerCrestWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(innerCrestGeo),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 })
  )
  innerCrestWire.rotation.x = -Math.PI / 2
  crestGroup.add(innerCrestWire)
  innerCrestGeo.dispose()

  // ======================================================================
  // DYNAMIC WINDING 3D RACETRACK, KERBS & FINISH LINE GANTRY
  // ======================================================================
  const trackGroup = new THREE.Group()
  scene.add(trackGroup)

  const trackWidth = 42
  const trackLength = 132
  const segW = 42
  const segL = 96
  const terrainGeo = new THREE.PlaneGeometry(trackWidth, trackLength, segW, segL)
  terrainGeo.rotateX(-Math.PI / 2)

  const posAttr = terrainGeo.attributes.position
  const baseTrackX = new Float32Array(posAttr.count)
  const baseTrackZ = new Float32Array(posAttr.count)
  const baseHeights = new Float32Array(posAttr.count)

  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i)
    const vz = posAttr.getZ(i)
    baseTrackX[i] = vx
    baseTrackZ[i] = vz

    const distFromTrackCenter = Math.abs(vx)
    let h = 0
    if (distFromTrackCenter > 3.6) {
      const wallFactor = (distFromTrackCenter - 3.6) / 15
      h = Math.pow(wallFactor, 1.55) * 8.0
    }
    posAttr.setY(i, h)
    baseHeights[i] = h
  }
  terrainGeo.computeVertexNormals()

  const terrainWireMat = new THREE.MeshBasicMaterial({
    color: 0xe8000d,
    wireframe: true,
    transparent: true,
    opacity: 0.24,
  })
  trackGroup.add(new THREE.Mesh(terrainGeo, terrainWireMat))

  const kerbGroup = new THREE.Group()
  trackGroup.add(kerbGroup)
  const kerbDashes = []
  const KERB_COUNT = 56
  const kerbGeo = new THREE.BoxGeometry(0.28, 0.035, 1.35)

  for (let i = 0; i < KERB_COUNT; i++) {
    for (const side of [-1, 1]) {
      const isRed = i % 2 === 0
      const dash = new THREE.Mesh(kerbGeo, isRed ? neonRedMat : glowWhiteMat)
      dash.userData.side = side
      dash.userData.baseIndex = i
      dash.position.set(side * 3.25, 0.025, -i * 2.3 + 63.0)
      kerbGroup.add(dash)
      kerbDashes.push(dash)
    }
  }

  function createCheckeredFinishAsphaltTexture() {
    const c = document.createElement('canvas')
    c.width = 1024
    c.height = 256
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#0b0b0f'
    ctx.fillRect(0, 0, 1024, 256)

    ctx.fillStyle = '#e8000d'
    ctx.fillRect(0, 0, 1024, 18)
    ctx.fillRect(0, 238, 1024, 18)

    const cols = 16
    const rows = 3
    const cellW = 1024 / cols
    const cellH = (238 - 18) / rows
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        ctx.fillStyle = (r + col) % 2 === 0 ? '#f5f5f7' : '#0d0d12'
        ctx.fillRect(col * cellW, 18 + r * cellH, cellW + 0.5, cellH + 0.5)
      }
    }
    const tex = new THREE.CanvasTexture(c)
    tex.needsUpdate = true
    return tex
  }

  function createFinishGantryBannerTexture() {
    const c = document.createElement('canvas')
    c.width = 1024
    c.height = 160
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#09090d'
    ctx.fillRect(0, 0, 1024, 160)

    ctx.fillStyle = '#e8000d'
    ctx.fillRect(0, 0, 1024, 10)
    ctx.fillRect(0, 150, 1024, 10)

    const sq = 28
    for (let r = 0; r < 5; r++) {
      for (let col = 0; col < 5; col++) {
        ctx.fillStyle = (r + col) % 2 === 0 ? '#f5f5f7' : '#121218'
        ctx.fillRect(14 + col * sq, 10 + r * sq, sq, sq)
        ctx.fillRect(1024 - 14 - (5 - col) * sq, 10 + r * sq, sq, sq)
      }
    }

    ctx.fillStyle = '#e8000d'
    ctx.fillRect(175, 26, 175, 108)
    ctx.fillStyle = '#ffffff'
    ctx.font = 'italic 900 38px "Montserrat", "Arial Black", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('FINISH', 262, 82)

    ctx.fillStyle = '#f5f5f5'
    ctx.font = 'italic 900 40px "Montserrat", "Arial Black", sans-serif'
    ctx.fillText('1.5 ADANA TEMREN', 612, 82)

    const tex = new THREE.CanvasTexture(c)
    tex.needsUpdate = true
    return tex
  }

  const FINISH_LINE_Z = 5.6
  const finishLineGroup = new THREE.Group()
  trackGroup.add(finishLineGroup)

  const finishStripMat = new THREE.MeshBasicMaterial({
    map: createCheckeredFinishAsphaltTexture(),
    side: THREE.DoubleSide,
  })
  const finishStripMesh = new THREE.Mesh(new THREE.PlaneGeometry(6.3, 1.25), finishStripMat)
  finishStripMesh.rotation.x = -Math.PI / 2
  finishStripMesh.position.set(0, 0.032, 0)
  finishLineGroup.add(finishStripMesh)

  for (const side of [-1, 1]) {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.75, 0.28), glossBlackWingMat)
    tower.position.set(side * 3.35, 1.375, 0)
    finishLineGroup.add(tower)

    const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.55, 0.31), neonRedMat)
    ledStrip.position.set(side * 3.24, 1.375, 0)
    finishLineGroup.add(ledStrip)
  }

  const gantryBridge = new THREE.Mesh(new THREE.BoxGeometry(6.95, 0.52, 0.32), glossBlackWingMat)
  gantryBridge.position.set(0, 2.62, 0)
  finishLineGroup.add(gantryBridge)

  const gantryBannerMat = new THREE.MeshBasicMaterial({
    map: createFinishGantryBannerTexture(),
  })
  const bannerFront = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 0.48), gantryBannerMat)
  bannerFront.position.set(0, 2.62, 0.168)
  finishLineGroup.add(bannerFront)

  const bannerRear = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 0.48), gantryBannerMat)
  bannerRear.position.set(0, 2.62, -0.168)
  bannerRear.rotation.y = Math.PI
  finishLineGroup.add(bannerRear)

  const finishLightActiveMat = new THREE.MeshBasicMaterial({ color: 0xe8000d })
  for (const lx of [-1.3, -0.65, 0, 0.65, 1.3]) {
    const podBox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.18), glossBlackWingMat)
    podBox.position.set(lx, 2.24, 0)
    finishLineGroup.add(podBox)

    const lensF = new THREE.Mesh(new THREE.CircleGeometry(0.075, 16), finishLightActiveMat)
    lensF.position.set(lx, 2.24, 0.095)
    finishLineGroup.add(lensF)

    const lensB = new THREE.Mesh(new THREE.CircleGeometry(0.075, 16), finishLightActiveMat)
    lensB.position.set(lx, 2.24, -0.095)
    lensB.rotation.y = Math.PI
    finishLineGroup.add(lensB)
  }

  function getTrackCenterX(z, turnFactor, finaleCornerFactor, carAnchorX = 0) {
    if (z <= 0) {
      const d = -z / 46
      return carAnchorX + turnFactor * Math.pow(d, 1.55) * 20.0
    } else {
      const dFwd = z / 16.0
      return (
        carAnchorX +
        finaleCornerFactor * Math.pow(dFwd, 1.65) * 7.2 -
        turnFactor * dFwd * 2.4
      )
    }
  }

  function getTrackTangentYaw(z, turnFactor, finaleCornerFactor, carAnchorX = 0) {
    const x1 = getTrackCenterX(z - 0.5, turnFactor, finaleCornerFactor, carAnchorX)
    const x2 = getTrackCenterX(z + 0.5, turnFactor, finaleCornerFactor, carAnchorX)
    return Math.atan2(x2 - x1, 1.0)
  }

  // ======================================================================
  // UNPROJECT "." DOT IN "1.5" INTO 3D WORLD COORDINATES
  // ======================================================================
  const tempVec = new THREE.Vector3()
  function getDot3DPosition(targetDepthZ = 4.2) {
    if (!dotAnchor) return new THREE.Vector3(0, 1.4, targetDepthZ)
    const rect = dotAnchor.getBoundingClientRect()
    const cx = rect.left + rect.width * 0.5
    const cy = rect.top + rect.height * 0.5

    const ndcX = (cx / window.innerWidth) * 2 - 1
    const ndcY = -(cy / window.innerHeight) * 2 + 1

    tempVec.set(ndcX, ndcY, 0.5)
    tempVec.unproject(camera)
    const dir = tempVec.sub(camera.position).normalize()
    const distance = (targetDepthZ - camera.position.z) / dir.z
    return camera.position.clone().add(dir.multiplyScalar(distance))
  }

  function getDotExactWheelScale(targetDepthZ = 4.2) {
    if (!dotAnchor) return 0.145
    const rect = dotAnchor.getBoundingClientRect()
    const desiredPx = Math.max(14, Math.min(rect.width, rect.height))
    const camDist = Math.max(1.0, camera.position.z - targetDepthZ)
    const vFovRad = (camera.fov * Math.PI) / 180
    const visibleWorldHeight = 2 * camDist * Math.tan(vFovRad * 0.5)
    const desiredWorldDiam = (desiredPx / Math.max(1, window.innerHeight)) * visibleWorldHeight
    return clamp(desiredWorldDiam / 0.9, 0.06, 0.24)
  }

  // ======================================================================
  // SCROLL TIMELINE & ANIMATION LOOP (60fps Smooth Lerp)
  // ======================================================================
  let targetScrollProgress = 0
  let smoothProgress = 0
  let lastScrollY = window.scrollY
  let scrollVelocity = 0

  function updateScrollTarget() {
    const scrollY = window.scrollY || window.pageYOffset
    targetScrollProgress = clamp(scrollY / getTrackMaxScroll(), 0, 1)

    const delta = Math.abs(scrollY - lastScrollY)
    scrollVelocity = clamp(delta * 0.04, 0, 4.5)
    lastScrollY = scrollY
  }

  addListener(window, 'scroll', updateScrollTarget, { passive: true })
  updateScrollTarget()
  smoothProgress = targetScrollProgress

  function applyStageState(
    el,
    enterStart,
    enterEnd,
    exitStart,
    exitEnd,
    progress,
    fromX = 0,
    fromY = 40
  ) {
    if (!el) return
    let alpha = 0
    let shiftX = 0
    let shiftY = 0

    if (progress < enterStart || progress > exitEnd) {
      alpha = 0
      el.style.visibility = 'hidden'
    } else {
      el.style.visibility = 'visible'
      if (progress <= enterEnd) {
        const t = smoothstep(enterStart, enterEnd, progress)
        alpha = t
        shiftX = lerp(fromX, 0, t)
        shiftY = lerp(fromY, 0, t)
      } else if (progress < exitStart) {
        alpha = 1
        shiftX = 0
        shiftY = 0
      } else {
        const t = smoothstep(exitStart, exitEnd, progress)
        alpha = 1 - t
        shiftX = lerp(0, fromX * 0.4, t)
        shiftY = lerp(0, -fromY * 0.8, t)
      }
    }

    el.style.opacity = alpha.toFixed(3)
    el.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`
    el.classList.toggle('stage-interactive', alpha > 0.25)
  }

  const clock = new THREE.Clock()
  let wheelAngle = 0
  let trackScrollOffset = 0
  let finaleDriveAwayDrift = 0
  let rafId = 0
  let destroyed = false

  // Software 3D Fallback
  let ctx2d = null
  const temrenLogoImg = new Image()
  temrenLogoImg.src = `${baseUrl}images/2026-2027/logolar/temren_wordmark_red.png`

  function drawSoftwareWheel(ctx, cx, cy, rad, spinAngle, tiltY) {
    ctx.save()
    ctx.translate(cx, cy)
    const depthWidth = Math.sin(tiltY) * rad * 0.65
    const faceScaleX = Math.max(0.28, Math.cos(tiltY))

    if (Math.abs(depthWidth) > 2) {
      ctx.fillStyle = '#222228'
      ctx.strokeStyle = '#3a3a44'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.ellipse(depthWidth, 0, rad * faceScaleX, rad, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()

      ctx.fillStyle = '#26262e'
      ctx.fillRect(0, -rad, depthWidth, rad * 2)

      ctx.strokeStyle = '#3f3f4a'
      ctx.lineWidth = Math.max(1.5, rad * 0.045)
      for (let i = 0; i < 14; i++) {
        const a = spinAngle + (i / 14) * Math.PI * 2
        if (Math.cos(a) > -0.2) {
          const ry = Math.sin(a) * rad * 0.96
          ctx.beginPath()
          ctx.moveTo(0, ry)
          ctx.lineTo(depthWidth, ry)
          ctx.stroke()
        }
      }
    }

    ctx.scale(faceScaleX, 1)
    ctx.beginPath()
    ctx.arc(0, 0, rad, 0, Math.PI * 2)
    ctx.fillStyle = '#18181d'
    ctx.fill()
    ctx.lineWidth = Math.max(1.5, rad * 0.04)
    ctx.strokeStyle = '#e8000d'
    ctx.stroke()

    for (let i = 0; i < 4; i++) {
      ctx.beginPath()
      ctx.arc(0, 0, rad * 0.77, spinAngle + i * (Math.PI / 2), spinAngle + i * (Math.PI / 2) + 0.9)
      ctx.strokeStyle = i % 2 === 0 ? '#e8000d' : '#f5f5f5'
      ctx.lineWidth = Math.max(2, rad * 0.085)
      ctx.stroke()
    }

    ctx.beginPath()
    ctx.arc(0, 0, rad * 0.6, 0, Math.PI * 2)
    ctx.fillStyle = '#09090c'
    ctx.fill()
    ctx.lineWidth = Math.max(1.5, rad * 0.05)
    ctx.strokeStyle = '#e0e0ea'
    ctx.stroke()

    ctx.beginPath()
    ctx.arc(0, 0, rad * 0.42, 0, Math.PI * 2)
    ctx.strokeStyle = '#7c7c88'
    ctx.lineWidth = Math.max(2, rad * 0.12)
    ctx.stroke()

    ctx.fillStyle = '#e8000d'
    ctx.fillRect(-rad * 0.46, -rad * 0.16, rad * 0.18, rad * 0.32)

    for (let i = 0; i < 10; i++) {
      const a = spinAngle + (i / 10) * Math.PI * 2
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(Math.cos(a) * rad * 0.58, Math.sin(a) * rad * 0.58)
      ctx.strokeStyle = i % 2 === 0 ? '#e4e4f0' : '#e8000d'
      ctx.lineWidth = Math.max(1.5, rad * 0.065)
      ctx.stroke()
    }

    ctx.beginPath()
    ctx.arc(0, 0, rad * 0.14, 0, Math.PI * 2)
    ctx.fillStyle = '#e8000d'
    ctx.fill()
    ctx.restore()
  }

  function renderSoftware3DFallback(
    p,
    wAngle,
    tOffset,
    morphToWheelT,
    wheelToCarT,
    carX,
    carY
  ) {
    if (!ctx2d) {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      ctx2d = canvas.getContext('2d')
    }
    if (!ctx2d) return
    const W = canvas.width
    const H = canvas.height
    ctx2d.clearRect(0, 0, W, H)

    const cx = W * 0.5
    const horizonY = H * 0.46

    ctx2d.save()
    ctx2d.strokeStyle = 'rgba(232, 0, 13, 0.24)'
    ctx2d.lineWidth = 1
    for (let i = -14; i <= 14; i++) {
      ctx2d.beginPath()
      ctx2d.moveTo(cx + i * 18, horizonY)
      ctx2d.lineTo(cx + i * 145, H)
      ctx2d.stroke()
    }
    const gridPhase = (tOffset % 3.5) / 3.5
    for (let row = 0; row < 14; row++) {
      const gt = Math.pow((row + gridPhase) / 14, 1.8)
      const y = lerp(horizonY, H, gt)
      ctx2d.beginPath()
      ctx2d.moveTo(0, y)
      ctx2d.lineTo(W, y)
      ctx2d.stroke()
    }

    for (let row = 0; row < 10; row++) {
      const kt = ((row + gridPhase * 2) % 10) / 10
      const y1 = lerp(horizonY, H, Math.pow(kt, 1.8))
      const y2 = lerp(horizonY, H, Math.pow(Math.min(1, kt + 0.055), 1.8))
      const spread1 = lerp(42, W * 0.46, Math.pow(kt, 1.8))
      const spread2 = lerp(42, W * 0.46, Math.pow(Math.min(1, kt + 0.055), 1.8))
      ctx2d.strokeStyle = row % 2 === 0 ? '#e8000d' : '#f5f5f5'
      ctx2d.lineWidth = lerp(2, 10, kt)
      for (const side of [-1, 1]) {
        ctx2d.beginPath()
        ctx2d.moveTo(cx + side * spread1, y1)
        ctx2d.lineTo(cx + side * spread2, y2)
        ctx2d.stroke()
      }
    }
    ctx2d.restore()

    if (p > 0.04) {
      ctx2d.save()
      arrows.forEach((a, idx) => {
        const depthT = clamp((a.mesh.position.z + 58) / 67.5, 0.05, 1)
        const projScale = Math.pow(depthT, 1.7)
        const sx = cx + a.mesh.position.x * 115 * projScale
        const sy = horizonY - (a.mesh.position.y - 1.4) * 95 * projScale
        const tailX = cx + a.mesh.position.x * 82 * projScale
        const tailY = horizonY - (a.mesh.position.y - 1.4) * 68 * projScale

        ctx2d.strokeStyle = idx % 2 === 0 ? '#e8000d' : 'rgba(232,0,13,0.6)'
        ctx2d.lineWidth = Math.max(1, 3.5 * projScale)
        ctx2d.beginPath()
        ctx2d.moveTo(tailX, tailY)
        ctx2d.lineTo(sx, sy)
        ctx2d.stroke()

        const ang = Math.atan2(sy - tailY, sx - tailX)
        const headSize = 14 * projScale + 3
        ctx2d.fillStyle = '#e8000d'
        ctx2d.beginPath()
        ctx2d.moveTo(sx, sy)
        ctx2d.lineTo(sx - Math.cos(ang - 0.45) * headSize, sy - Math.sin(ang - 0.45) * headSize)
        ctx2d.lineTo(sx - Math.cos(ang + 0.45) * headSize, sy - Math.sin(ang + 0.45) * headSize)
        ctx2d.closePath()
        ctx2d.fill()
      })
      ctx2d.restore()
    }

    const carScreenX = cx + carX * (W * 0.13)
    const carScreenY = H * 0.56 - carY * 115
    const carScale = clamp(smoothstep(0.16, 0.28, p), 0.01, 1) * Math.min(W / 1280, 1.15)

    if (p > 0.15) {
      ctx2d.save()
      ctx2d.translate(carScreenX, carScreenY)
      ctx2d.scale(carScale, carScale)

      ctx2d.fillStyle = '#0c0c10'
      ctx2d.strokeStyle = '#25252d'
      ctx2d.lineWidth = 2
      ctx2d.fillRect(-155, -215, 310, 42)
      ctx2d.strokeRect(-155, -215, 310, 42)
      ctx2d.fillRect(-164, -226, 12, 92)
      ctx2d.fillRect(152, -226, 12, 92)

      ctx2d.beginPath()
      ctx2d.moveTo(-78, -55)
      ctx2d.quadraticCurveTo(-68, -238, 0, -238)
      ctx2d.quadraticCurveTo(68, -238, 78, -55)
      ctx2d.strokeStyle = '#111116'
      ctx2d.lineWidth = 11
      ctx2d.stroke()

      ctx2d.fillStyle = '#0d0d11'
      ctx2d.fillRect(-36, -162, 72, 78)
      ctx2d.fillStyle = '#e8000d'
      ctx2d.beginPath()
      ctx2d.moveTo(-4, -146)
      ctx2d.lineTo(-18, -122)
      ctx2d.lineTo(18, -122)
      ctx2d.lineTo(-8, -96)
      ctx2d.closePath()
      ctx2d.fill()

      drawSoftwareWheel(ctx2d, -230, -25, 76, wAngle, 0.35)
      drawSoftwareWheel(ctx2d, 230, -25, 76, wAngle, -0.35)

      ctx2d.strokeStyle = '#14141a'
      ctx2d.lineWidth = 4
      for (const side of [-1, 1]) {
        ctx2d.beginPath()
        ctx2d.moveTo(side * 64, -38)
        ctx2d.lineTo(side * 225, 18)
        ctx2d.moveTo(side * 64, 12)
        ctx2d.lineTo(side * 225, 42)
        ctx2d.moveTo(side * 54, -58)
        ctx2d.lineTo(side * 218, 45)
        ctx2d.stroke()
      }

      drawSoftwareWheel(ctx2d, 235, 38, 84, wAngle, -0.28)

      ctx2d.fillStyle = '#0c0c10'
      ctx2d.fillRect(-225, 74, 450, 22)
      for (const side of [-1, 1]) {
        const bx = side < 0 ? -220 : 58
        ctx2d.fillRect(bx, 38, 162, 12)
        ctx2d.fillRect(bx, 54, 162, 12)
        ctx2d.fillRect(side * 224 - 5, 32, 10, 66)
      }

      ctx2d.fillStyle = '#f4f4f6'
      ctx2d.beginPath()
      ctx2d.moveTo(-74, -64)
      ctx2d.lineTo(74, -64)
      ctx2d.lineTo(36, 86)
      ctx2d.lineTo(-36, 86)
      ctx2d.closePath()
      ctx2d.fill()

      ctx2d.fillStyle = '#e8000d'
      ctx2d.beginPath()
      ctx2d.moveTo(-68, -32)
      ctx2d.lineTo(68, -32)
      ctx2d.lineTo(34, 86)
      ctx2d.lineTo(-34, 86)
      ctx2d.closePath()
      ctx2d.fill()

      ctx2d.fillStyle = '#f4f4f6'
      ctx2d.beginPath()
      ctx2d.moveTo(-58, -36)
      ctx2d.lineTo(58, -36)
      ctx2d.lineTo(0, 72)
      ctx2d.closePath()
      ctx2d.fill()

      ctx2d.fillStyle = '#0d0d10'
      ctx2d.beginPath()
      ctx2d.moveTo(-46, -34)
      ctx2d.lineTo(46, -34)
      ctx2d.lineTo(0, 54)
      ctx2d.closePath()
      ctx2d.fill()

      ctx2d.fillStyle = '#f4f4f6'
      ctx2d.beginPath()
      ctx2d.moveTo(-34, -36)
      ctx2d.lineTo(34, -36)
      ctx2d.lineTo(0, 32)
      ctx2d.closePath()
      ctx2d.fill()

      ctx2d.fillStyle = '#0d0d10'
      ctx2d.font = '900 18px "Montserrat", sans-serif'
      ctx2d.textAlign = 'center'
      ctx2d.fillText('E01', 0, -16)

      ctx2d.restore()
    }

    const dotRect = dotAnchor
      ? dotAnchor.getBoundingClientRect()
      : { left: cx - 18, top: H * 0.32, width: 36, height: 36 }
    const dotX = dotRect.left + dotRect.width * 0.5
    const dotY = dotRect.top + dotRect.height * 0.5
    const dotRad = Math.max(15, dotRect.width * 0.48)

    const targetFLX = carScreenX - 235 * carScale
    const targetFLY = carScreenY + 38 * carScale
    const targetFLRad = 84 * carScale

    let tireX, tireY, tireRad, tireTilt
    if (p <= 0.17) {
      tireX = lerp(dotX, cx, morphToWheelT)
      tireY = lerp(dotY, H * 0.48, morphToWheelT)
      tireRad = lerp(dotRad, 138, morphToWheelT)
      tireTilt = lerp(0, 0.55, morphToWheelT)
    } else {
      tireX = lerp(cx, targetFLX, wheelToCarT)
      tireY = lerp(H * 0.48, targetFLY, wheelToCarT)
      tireRad = lerp(138, targetFLRad, wheelToCarT)
      tireTilt = lerp(0.55, 0.28, wheelToCarT)
    }

    drawSoftwareWheel(ctx2d, tireX, tireY, tireRad, wAngle, tireTilt)
  }

  function animate() {
    if (destroyed) return
    rafId = requestAnimationFrame(animate)

    const dt = Math.min(clock.getDelta(), 0.05)
    const elapsed = clock.getElapsedTime()

    smoothProgress = lerp(smoothProgress, targetScrollProgress, 0.085)
    scrollVelocity = lerp(scrollVelocity, 0, 0.08)
    const p = smoothProgress

    const morphToWheelT = smoothstep(0.01, 0.17, p)
    const wheelToCarT = smoothstep(0.17, 0.29, p)
    const heroExitT = smoothstep(0.01, 0.14, p)
    const aspect = window.innerWidth / Math.max(1, window.innerHeight)
    const portraitT = clamp((1.05 - aspect) / 0.58, 0, 1)

    // 1. Update Hero DOM ("1 . 5 ADANA TEMREN")
    if (digit1 && digit5) {
      const splitOffset = heroExitT * lerp(360, 180, portraitT)
      const digitAlpha = 1 - heroExitT
      digit1.style.transform = `translate3d(${-splitOffset.toFixed(1)}px, 0, 0)`
      digit1.style.opacity = digitAlpha.toFixed(3)
      digit5.style.transform = `translate3d(${splitOffset.toFixed(1)}px, 0, 0)`
      digit5.style.opacity = digitAlpha.toFixed(3)
    }

    if (temrenBadge) {
      const fadeOut = 1 - heroExitT
      temrenBadge.style.opacity = fadeOut.toFixed(3)
      temrenBadge.style.transform = `translate3d(0, ${(-heroExitT * 35).toFixed(1)}px, 0)`
    }

    if (heroAdana && heroSub && heroCtas) {
      const fadeOut = 1 - heroExitT
      const dropY = heroExitT * 45
      heroAdana.style.opacity = fadeOut.toFixed(3)
      heroAdana.style.transform = `translate3d(0, ${dropY.toFixed(1)}px, 0)`
      if (wordTemren && wordTemren.parentElement) {
        wordTemren.parentElement.style.opacity = fadeOut.toFixed(3)
        wordTemren.parentElement.style.transform = `translate3d(0, ${dropY.toFixed(1)}px, 0)`
      }
      heroSub.style.opacity = fadeOut.toFixed(3)
      heroSub.style.transform = `translate3d(0, ${dropY.toFixed(1)}px, 0)`
      heroCtas.style.opacity = fadeOut.toFixed(3)
      heroCtas.style.transform = `translate3d(0, ${dropY.toFixed(1)}px, 0)`
      heroCtas.style.pointerEvents = fadeOut > 0.2 ? 'auto' : 'none'
    }

    if (heroLines) {
      heroLines.style.opacity = String(1 - smoothstep(0.15, 0.3, p) * 0.65)
    }

    if (stageHero) {
      stageHero.style.visibility = p > 0.18 ? 'hidden' : 'visible'
      stageHero.classList.toggle('stage-interactive', p <= 0.14)
    }

    // 2. Apply Content Stages (BTR01-Tuğrul, Formula Student & Motorsporları, 2026-2027 Captains)
    const stageSlideX = lerp(75, 28, portraitT)
    applyStageState(stageCar, 0.28, 0.35, 0.47, 0.53, p, -stageSlideX, 25)
    applyStageState(stageAbout, 0.53, 0.6, 0.69, 0.74, p, stageSlideX, 25)
    applyStageState(stageCaptains, 0.74, 0.8, 0.85, 0.9, p, 0, 40)

    // 3. Update Bottom HUD Dock & Custom Right-Edge Formula Car Scrollbar + Start-Grid Cue
    const activeChapter = p < 0.28 ? 0 : p < 0.53 ? 1 : p < 0.75 ? 2 : 3
    dockItems.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === activeChapter)
    })

    const cueExit = smoothstep(0.008, 0.075, p)
    const cueAlpha = 1 - cueExit

    if (fscrollTrack && fscrollCarThumb && fscrollRedTrail) {
      const trackH = fscrollTrack.clientHeight || 500
      const thumbH = fscrollCarThumb.offsetHeight || 56
      const maxTravel = Math.max(1, trackH - thumbH)
      const rawScrollRatio = clamp((window.scrollY || 0) / getDocMaxScroll(), 0, 1)
      const displayRatio = rawScrollRatio

      // Launch-control double engine rev pulse while waiting on the Start Grid
      const idleWeight = fscrollCarThumb.classList.contains('dragging')
        ? 0
        : 1 - smoothstep(0.002, 0.025, displayRatio)
      const revWave =
        Math.pow(Math.max(0, Math.sin(elapsed * 3.1)), 4) +
        0.65 * Math.pow(Math.max(0, Math.sin(elapsed * 3.1 - 0.85)), 4)
      const idleNudgePx = idleWeight * revWave * 5.0

      const carTopPx = displayRatio * maxTravel + idleNudgePx
      const trailHeightPx = Math.min(trackH, carTopPx + 14)

      fscrollCarThumb.style.top = `${carTopPx.toFixed(1)}px`
      fscrollCarThumb.setAttribute('aria-valuenow', String(Math.round(displayRatio * 100)))
      fscrollRedTrail.style.height = `${trailHeightPx.toFixed(1)}px`

      if (fscrollAfterburner) {
        const flameScale = clamp(
          0.4 + scrollVelocity * 0.55 + idleWeight * revWave * 0.95,
          0.4,
          2.2
        )
        const flameAlpha = clamp(
          0.25 + scrollVelocity * 0.4 + idleWeight * revWave * 0.65,
          0.25,
          1.0
        )
        fscrollAfterburner.style.opacity = flameAlpha.toFixed(2)
        fscrollAfterburner.style.transform = `translateX(-50%) scaleY(${flameScale.toFixed(2)})`
      }

      if (fscrollTrackChevrons) {
        fscrollTrackChevrons.style.opacity = cueAlpha.toFixed(3)
      }

      if (scrollIndicator) {
        scrollIndicator.style.opacity = cueAlpha.toFixed(3)
        scrollIndicator.style.pointerEvents = cueAlpha > 0.25 ? 'auto' : 'none'
        scrollIndicator.style.transform =
          cueExit > 0.001 ? `translate3d(0, ${(cueExit * 18).toFixed(1)}px, 0)` : 'none'
      }
    }

    if (hudBottomBar) {
      const hudAlpha = 1 - smoothstep(0.86, 0.92, p)
      hudBottomBar.style.opacity = hudAlpha.toFixed(3)
      hudBottomBar.style.pointerEvents = hudAlpha > 0.2 ? 'auto' : 'none'
    }

    // 4. 3D ROAD & CAR ALIGNMENT + CORNERING TRANSITIONS + FINISH LINE CORNER FINALE
    const stage2T = smoothstep(0.26, 0.36, p) * (1 - smoothstep(0.47, 0.54, p))
    const stage3T = smoothstep(0.52, 0.61, p) * (1 - smoothstep(0.69, 0.75, p))
    const stage4RawT = smoothstep(0.74, 0.81, p)
    const finaleCornerT = smoothstep(0.83, 0.91, p)
    const stage4T = stage4RawT * (1 - finaleCornerT)

    if (p > 0.85) {
      finaleDriveAwayDrift = Math.min(
        16.5,
        finaleDriveAwayDrift + dt * 3.25 * smoothstep(0.85, 0.93, p)
      )
    } else {
      finaleDriveAwayDrift = lerp(finaleDriveAwayDrift, 0, Math.min(1, dt * 6.0))
    }

    const scrollCornerZ = smoothstep(0.84, 0.96, p) * 1.65
    const carLocalZ = (scrollCornerZ + finaleDriveAwayDrift) * finaleCornerT

    const turn1EntryBend = smoothstep(0.22, 0.3, p) * (1 - smoothstep(0.3, 0.38, p))
    const chicaneTransitionBend = smoothstep(0.46, 0.53, p) * (1 - smoothstep(0.53, 0.61, p))
    const turn3ExitBend = smoothstep(0.68, 0.75, p) * (1 - smoothstep(0.75, 0.82, p))
    const cornerTransitionBend =
      (turn1EntryBend * 0.85 - chicaneTransitionBend * 1.15 + turn3ExitBend * 0.75) *
      (1 - finaleCornerT)

    const lateralSpread = lerp(1.85, 0.22, portraitT)
    const sectionTrackX =
      stage2T * lateralSpread - stage3T * lateralSpread + stage4T * lerp(0.25, 0.0, portraitT)
    const trackOriginX = lerp(sectionTrackX, lerp(-1.65, -1.15, portraitT), finaleCornerT)
    const baseCarZ = lerp(-3.2, 0.15, wheelToCarT)

    const sectionCarYaw =
      stage2T * 0.86 -
      stage3T * 0.92 +
      stage4RawT * 1.15 +
      Math.sin(elapsed * 1.6) * 0.015 * wheelToCarT
    const trackYaw = lerp(sectionCarYaw, 2.46, finaleCornerT)

    const localCarX = getTrackCenterX(carLocalZ, cornerTransitionBend, finaleCornerT)
    const localCarYaw = getTrackTangentYaw(carLocalZ, cornerTransitionBend, finaleCornerT)
    const curveSteer =
      getTrackTangentYaw(carLocalZ + 1.4, cornerTransitionBend, finaleCornerT) - localCarYaw

    const cosTY = Math.cos(trackYaw)
    const sinTY = Math.sin(trackYaw)
    const targetCarX = trackOriginX + localCarX * cosTY + carLocalZ * sinTY
    const targetCarY = Math.sin(elapsed * 16) * 0.006 * wheelToCarT
    const targetCarZ = baseCarZ - localCarX * sinTY + carLocalZ * cosTY
    const targetCarYaw = trackYaw + localCarYaw
    const targetCarRoll = (cornerTransitionBend + curveSteer * 2.2) * -0.06

    carRoot.position.set(targetCarX, targetCarY, targetCarZ)
    carRoot.rotation.set(0, targetCarYaw, targetCarRoll)

    finishLineGroup.visible = p > 0.81
    const finishLocalX = getTrackCenterX(FINISH_LINE_Z, cornerTransitionBend, finaleCornerT)
    const finishLocalYaw = getTrackTangentYaw(FINISH_LINE_Z, cornerTransitionBend, finaleCornerT)
    finishLineGroup.position.set(finishLocalX, 0, FINISH_LINE_Z)
    finishLineGroup.rotation.y = finishLocalYaw

    const hasCrossedFinish = carLocalZ >= FINISH_LINE_Z - 0.35
    finishLightActiveMat.color.setHex(hasCrossedFinish ? 0x00ff55 : 0xe8000d)

    if (fiaRainLightMesh && fiaRainLightMesh.material) {
      const pulse = 0.75 + 0.25 * Math.sin(elapsed * 14.0)
      neonRedMat.opacity = clamp(0.82 + finaleCornerT * 0.18 * pulse, 0.7, 1.0)
    }

    const frontSteerYaw = cornerTransitionBend * 0.38 + curveSteer * 1.65
    wheelFR.rotation.y = frontSteerYaw

    const mobileStageCardLift = portraitT * (stage2T + stage3T)
    const mobileCaptainsLift = portraitT * stage4T
    const camX =
      (stage2T * 0.35 - stage3T * 0.35 + stage4T * 0.2) *
        (1 - portraitT * 0.8) *
        (1 - finaleCornerT) +
      finaleCornerT * lerp(0.25, 0.35, portraitT)
    const camY =
      lerp(1.45, 1.38, wheelToCarT) +
      (stage2T + stage3T) * 0.18 +
      stage4T * 0.12 +
      finaleCornerT * 0.32 +
      mobileStageCardLift * 0.28 +
      finaleCornerT * portraitT * 0.25
    const camZ =
      lerp(7.2, 6.45, wheelToCarT) -
      (stage2T + stage3T) * 0.1 -
      finaleCornerT * 0.25 +
      portraitT * wheelToCarT * 3.35 +
      portraitT * finaleCornerT * 1.15
    camera.position.set(camX, camY, camZ)
    camera.lookAt(
      lerp(targetCarX * 0.52, lerp(0.55, 0.35, portraitT), finaleCornerT),
      lerp(
        0.65 - stage4T * 0.42 - mobileStageCardLift * 0.78 + mobileCaptainsLift * 0.22,
        lerp(-0.32, -0.85, portraitT),
        finaleCornerT
      ),
      lerp(-0.35 * (stage2T + stage3T), -6.2, finaleCornerT)
    )
    camera.updateMatrixWorld()

    // 5. "1.5" DOT-SIZED TIRE -> 3D SPINNING TIRE -> CAR FRONT WHEEL
    const dotWorldPos = getDot3DPosition(4.2)
    const centerShowPos = new THREE.Vector3(0, 1.18, 3.85)

    carRoot.updateMatrixWorld()
    const targetSocketWorldPos = frontLeftWheelSocket.clone().applyMatrix4(carRoot.matrixWorld)
    const targetSocketQuat = new THREE.Quaternion()
    carRoot.getWorldQuaternion(targetSocketQuat)
    const steerQuat = new THREE.Quaternion().setFromAxisAngle(
      new THREE.Vector3(0, 1, 0),
      frontSteerYaw
    )
    targetSocketQuat.multiply(steerQuat)

    const dotBaseScale = getDotExactWheelScale(4.2)
    const showcaseWheelScale = lerp(1.22, 0.8, portraitT)

    if (p <= 0.17) {
      morphWheel.position.lerpVectors(dotWorldPos, centerShowPos, morphToWheelT)
      const s = lerp(dotBaseScale, showcaseWheelScale, morphToWheelT)
      morphWheel.scale.set(s, s, s)
      morphWheel.rotation.set(
        lerp(0, 0.18, morphToWheelT),
        lerp(Math.PI / 2, 0.52, morphToWheelT),
        0
      )
    } else {
      morphWheel.position.lerpVectors(centerShowPos, targetSocketWorldPos, wheelToCarT)
      const s = lerp(showcaseWheelScale, 1.0, wheelToCarT)
      morphWheel.scale.set(s, s, s)

      const showcaseEuler = new THREE.Euler(0.18, 0.52, 0)
      const showcaseQuat = new THREE.Quaternion().setFromEuler(showcaseEuler)
      morphWheel.quaternion.slerpQuaternions(showcaseQuat, targetSocketQuat, wheelToCarT)
    }

    wheelHeroLight.position.set(
      morphWheel.position.x + 0.7,
      morphWheel.position.y + 0.6,
      morphWheel.position.z + 1.4
    )

    carBodyGroup.visible = p > 0.15
    const bodyScale = clamp(smoothstep(0.16, 0.28, p), 0.001, 1)
    carBodyGroup.scale.set(bodyScale, bodyScale, bodyScale)

    const isScrollingStarted = smoothstep(0.002, 0.03, p)
    const forwardSpinSpeed =
      isScrollingStarted * lerp(0.0, 22.0, smoothstep(0.002, 0.3, p)) + scrollVelocity * 9.0
    wheelAngle += dt * forwardSpinSpeed

    ;[morphWheel, wheelFR, wheelRL, wheelRR].forEach((w) => {
      if (w && w.userData.spinGroup) {
        w.userData.spinGroup.rotation.x = wheelAngle
      }
    })

    // 6. ALIGN ROAD WITH CAR HEADING
    const environmentAlpha = smoothstep(0.08, 0.26, p)
    terrainWireMat.opacity = lerp(0.06, 0.3, environmentAlpha)

    const forwardTrackSpeed = lerp(6.0, 26.0, environmentAlpha) + scrollVelocity * 10.0
    trackScrollOffset += dt * forwardTrackSpeed

    trackGroup.position.set(trackOriginX, 0, baseCarZ)
    trackGroup.rotation.y = trackYaw

    for (let i = 0; i < posAttr.count; i++) {
      const bx = baseTrackX[i]
      const bz = baseTrackZ[i]
      const localCurveX = getTrackCenterX(bz, cornerTransitionBend, finaleCornerT, 0)
      const waveHeight =
        Math.abs(bx) > 3.6
          ? baseHeights[i] +
            Math.sin(bx * 0.75) * Math.cos((bz + trackScrollOffset) * 0.28) * 0.65
          : 0
      posAttr.setX(i, bx + localCurveX)
      posAttr.setY(i, waveHeight)
    }
    posAttr.needsUpdate = true

    const totalKerbSpan = KERB_COUNT * 2.3
    kerbDashes.forEach((dash) => {
      dash.position.z -= dt * forwardTrackSpeed
      if (dash.position.z < -totalKerbSpan * 0.5) {
        dash.position.z += totalKerbSpan
      }
      const kz = dash.position.z
      const localCurveX = getTrackCenterX(kz, cornerTransitionBend, finaleCornerT, 0)
      const localTangentYaw = getTrackTangentYaw(kz, cornerTransitionBend, finaleCornerT, 0)
      dash.position.x = localCurveX + dash.userData.side * 3.25
      dash.rotation.y = localTangentYaw
    })

    arrowStreamGroup.visible = p > 0.04
    arrowStreamGroup.position.set(trackOriginX, 0, baseCarZ)
    arrowStreamGroup.rotation.y = trackYaw

    const arrowSpeedBoost =
      isScrollingStarted * lerp(0.3, 1.5, environmentAlpha) + scrollVelocity * 0.45

    const safeRadiusX = 3.2
    const safeRadiusY = 2.3

    arrows.forEach((a) => {
      a.mesh.position.z += dt * a.speed * arrowSpeedBoost
      a.mesh.rotation.z += dt * a.rotSpeed

      let nextX = a.baseX + Math.sin(elapsed * 1.4 + a.phase) * 0.25
      let nextY = a.baseY + Math.cos(elapsed * 1.2 + a.phase) * 0.18

      const dx = nextX
      const dy = nextY - (targetCarY + 0.85)
      const normDistSq =
        (dx * dx) / (safeRadiusX * safeRadiusX) + (dy * dy) / (safeRadiusY * safeRadiusY)

      if (normDistSq < 1.0) {
        const normDist = Math.max(0.001, Math.sqrt(normDistSq))
        const pushFactor = 1.06 / normDist
        nextX = dx * pushFactor
        nextY = Math.max(0.6, targetCarY + 0.85 + Math.abs(dy) * pushFactor)
      }

      a.mesh.position.x = nextX
      a.mesh.position.y = nextY
      a.mesh.rotation.y = 0

      if (a.mesh.position.z > 12.0) {
        a.mesh.position.z = -58 - Math.random() * 12
      }
    })

    crestGroup.visible = p > 0.06
    const crestScale = smoothstep(0.06, 0.28, p)
    crestGroup.scale.set(crestScale, crestScale, crestScale)
    crestGroup.position.set(
      lerp(trackOriginX - Math.sin(trackYaw) * 14.0, 2.8, finaleCornerT),
      2.2 + Math.sin(elapsed * 1.5) * 0.18,
      lerp(baseCarZ - Math.cos(trackYaw) * 14.0, -21.0, finaleCornerT)
    )
    crestGroup.rotation.y = lerp(trackYaw, 0, finaleCornerT)
    crestGroup.rotation.z = Math.sin(elapsed * 0.7) * 0.08

    if (hasWebGL) {
      renderer.render(scene, camera)
    } else {
      renderSoftware3DFallback(
        p,
        wheelAngle,
        trackScrollOffset,
        morphToWheelT,
        wheelToCarT,
        targetCarX,
        targetCarY
      )
    }
  }

  animate()

  addListener(window, 'resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    if (hasWebGL) {
      renderer.setSize(window.innerWidth, window.innerHeight)
    } else {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
  })

  // Deterministic cleanup on unmount / route change
  return () => {
    destroyed = true
    if (rafId) cancelAnimationFrame(rafId)
    cleanups.forEach((fn) => fn())
    document.documentElement.classList.remove('home-3d-active')

    // Dispose all Three.js geometries, materials, and CanvasTextures
    const disposedGeos = new Set()
    const disposedMats = new Set()
    const disposedTex = new Set()

    const disposeMat = (mat) => {
      if (!mat || disposedMats.has(mat)) return
      disposedMats.add(mat)
      if (mat.map && !disposedTex.has(mat.map)) {
        disposedTex.add(mat.map)
        mat.map.dispose()
      }
      mat.dispose()
    }

    scene.traverse((obj) => {
      if (obj.geometry && !disposedGeos.has(obj.geometry)) {
        disposedGeos.add(obj.geometry)
        obj.geometry.dispose()
      }
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach(disposeMat)
        } else {
          disposeMat(obj.material)
        }
      }
    })

    if (hasWebGL && renderer) {
      renderer.dispose()
    }

    if (canvas.parentNode === canvasHostEl) {
      canvasHostEl.removeChild(canvas)
    }
  }
}
