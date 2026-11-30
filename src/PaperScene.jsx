
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function PaperScene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      38,
      1,
      0.1,
      100
    )
    camera.position.z = 7

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    })

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace

    container.appendChild(renderer.domElement)

    // LIGHTING
    scene.add(new THREE.AmbientLight(0xffffff, 1.8))

    const goldLight = new THREE.PointLight(0xc5a477, 18, 12)
    goldLight.position.set(2, 2, 3)
    scene.add(goldLight)

    const ivoryLight = new THREE.PointLight(0xffffff, 12, 10)
    ivoryLight.position.set(-3, -1, 2)
    scene.add(ivoryLight)

// GOLDEN RIM LIGHT
const rimLight = new THREE.SpotLight(
  0xc5a477,
  35,
  12,
  Math.PI / 5,
  0.7,
  1
)

rimLight.position.set(3, 3, 4)
rimLight.target.position.set(0, 0, 0)

scene.add(rimLight)
scene.add(rimLight.target)

// SOFT FRONT LIGHT
const frontLight = new THREE.DirectionalLight(0xffe6c4, 1.5)
frontLight.position.set(0, 2, 5)
scene.add(frontLight)

    // PAPER GROUP
    const paperGroup = new THREE.Group()
    scene.add(paperGroup)

    const geometry = new THREE.PlaneGeometry(2.8, 3.7, 48, 64)
    const positions = geometry.attributes.position

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i)
      const y = positions.getY(i)

      const curve =
        Math.sin(x * 1.5 + y * 0.7) * 0.12 +
        Math.cos(y * 1.2) * 0.07

      positions.setZ(i, curve)
    }

    geometry.computeVertexNormals()

    const material = new THREE.MeshPhysicalMaterial({
      color: 0xe9dfd0,
      metalness: 0.22,
      roughness: 0.16,
      transmission: 0.35,
      thickness: 0.8,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.78,
    })

    const paper = new THREE.Mesh(geometry, material)
    paperGroup.add(paper)
// CENTERPIECE SIGNATURE
const signatureCanvas = document.createElement('canvas')
signatureCanvas.width = 512
signatureCanvas.height = 256

const context = signatureCanvas.getContext('2d')

context.clearRect(0, 0, 512, 256)

context.textAlign = 'center'
context.fillStyle = '#c5a477'
context.font = '600 42px Georgia'
context.fillText('CENTERPIECE', 256, 115)

context.fillStyle = '#e9dfd0'
context.font = '22px Arial'
context.letterSpacing = '8px'
context.fillText('EVENTS & EXPERIENCES', 256, 165)

const signatureTexture = new THREE.CanvasTexture(signatureCanvas)
signatureTexture.colorSpace = THREE.SRGBColorSpace

const signatureMaterial = new THREE.MeshBasicMaterial({
  map: signatureTexture,
  transparent: true,
  depthWrite: false,
})
const signatureGeometry = new THREE.PlaneGeometry(2.2, 1.1)

const signature = new THREE.Mesh(
  signatureGeometry,
  signatureMaterial
)

signature.position.set(0, 0, 0.12)
paperGroup.add(signature)
    // GOLD ACCENT
    const borderPoints = [
      new THREE.Vector3(-1.4, -1.85, 0.08),
      new THREE.Vector3(1.4, -1.85, 0.08),
      new THREE.Vector3(1.4, 1.85, 0.08),
      new THREE.Vector3(-1.4, 1.85, 0.08),
      new THREE.Vector3(-1.4, -1.85, 0.08),
    ]

    const borderGeometry = new THREE.BufferGeometry().setFromPoints(borderPoints)

    const borderMaterial = new THREE.LineBasicMaterial({
      color: 0xc5a477,
      transparent: true,
      opacity: 0.85,
    })

    const border = new THREE.Line(borderGeometry, borderMaterial)
    paperGroup.add(border)

    paperGroup.rotation.set(-0.12, -0.2, -0.08)

    // MOUSE INTERACTION
    let pointerX = 0
    let pointerY = 0

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect()

      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }

    container.addEventListener('pointermove', handlePointerMove)

    // RESPONSIVE SIZE
    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth
      const height = container.clientHeight

      if (!width || !height) return

      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    })

    resizeObserver.observe(container)

    // ANIMATION
   const timer = new THREE.Timer()
    let animationId

    const animate = () => {
      animationId = requestAnimationFrame(animate)

      timer.update()
const elapsed = timer.getElapsed()

      paperGroup.position.y = Math.sin(elapsed * 0.8) * 0.12
      paperGroup.rotation.y += (pointerX * 0.16 - paperGroup.rotation.y + 0.2) * 0.025
      paperGroup.rotation.x += (-pointerY * 0.12 - paperGroup.rotation.x - 0.12) * 0.025
      paperGroup.rotation.z = -0.08 + Math.sin(elapsed * 0.5) * 0.025

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      timer.dispose()
      resizeObserver.disconnect()
      container.removeEventListener('pointermove', handlePointerMove)

      geometry.dispose()
      material.dispose()
      borderGeometry.dispose()
      borderMaterial.dispose()
signatureGeometry.dispose()
signatureMaterial.dispose()
signatureTexture.dispose()
      renderer.dispose()

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} className="paper-scene" />
}

export default PaperScene
