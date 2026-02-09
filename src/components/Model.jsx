import React, { useEffect, useRef } from 'react'
import * as THREE from "three"
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF, useTexture, useAnimations } from '@react-three/drei'
import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


const Model = () => {


    gsap.registerPlugin(useGSAP())
    gsap.registerPlugin(ScrollTrigger)


    const model = useGLTF("/models/three.drc.glb")

    useThree(({ camera, scene, gl }) => {
        camera.position.z = 0.55
        gl.toneMapping = THREE.ReinhardToneMapping
        gl.outputColorSpace = THREE.SRGBColorSpace
    })

    const { actions } = useAnimations(model.animations, model.scene)

    useEffect(() => {
        actions["Take 001"].play()
    }, [actions])



    const [normalMap] = (useTexture(["/dog_normals.jpg",]))
        .map(texture => {
            texture.flipY = false
            texture.colorSpace = THREE.SRGBColorSpace
            return texture
        })



    const [
        overlay1,
        overlay2,
        overlay3,
        overlay4,
        overlay5,
        overlay6,
        overlay7,
        overlay8,
        overlay9,
        overlay10,
        overlay11,
        overlay12,
        overlay13,
        overlay14,
        overlay15,
        overlay16,
        overlay17,
        overlay18,
        overlay19,
        overlay20
    ] = (useTexture([
        "/overlay/overlay-1.png",
        "/overlay/overlay-2.png",
        "/overlay/overlay-3.png",
        "/overlay/overlay-4.png",
        "/overlay/overlay-5.png",
        "/overlay/overlay-6.png",
        "/overlay/overlay-7.png",
        "/overlay/overlay-8.png",
        "/overlay/overlay-9.png",
        "/overlay/overlay-10.png",
        "/overlay/overlay-11.png",
        "/overlay/overlay-12.png",
        "/overlay/overlay-13.png",
        "/overlay/overlay-14.png",
        "/overlay/overlay-15.png",
        "/overlay/overlay-16.png",
        "/overlay/overlay-17.png",
        "/overlay/overlay-18.png",
        "/overlay/overlay-19.png",
        "/overlay/overlay-20.png",
    ])).map(texture => {
        texture.colorSpace = THREE.SRGBColorSpace
        return texture
    })

    const [leafs, branchNormalMap] = (useTexture(["/branches_diffuse.jpeg", "branches_normals.jpeg"]))
        .map(texture => {
            texture.colorSpace = THREE.SRGBColorSpace
            return texture
        })

    const material = useRef({
        uMatcap1: { value: overlay19 },
        uMatcap2: { value: overlay2 },
        uProgress: { value: 1.0 }
    })

    const dogMaterial = new THREE.MeshMatcapMaterial({
        normalMap: normalMap,
        matcap: overlay2
    })

    const branchMaterial = new THREE.MeshMatcapMaterial({
        normalMap: branchNormalMap,
        map: leafs,
    })

    function onBeforeCompile(shader) {
        shader.uniforms.uMatcapTexture1 = material.current.uMatcap1
        shader.uniforms.uMatcapTexture2 = material.current.uMatcap2
        shader.uniforms.uProgress = material.current.uProgress

        // Store reference to shader uniforms for GSAP animation

        shader.fragmentShader = shader.fragmentShader.replace(
            "void main() {",
            `
        uniform sampler2D uMatcapTexture1;
        uniform sampler2D uMatcapTexture2;
        uniform float uProgress;

        void main() {
        `
        )

        shader.fragmentShader = shader.fragmentShader.replace(
            "vec4 matcapColor = texture2D( matcap, uv );",
            `
          vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
          vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
          float transitionFactor  = 0.2;
          
          float progress = smoothstep(uProgress - transitionFactor,uProgress, (vViewPosition.x+vViewPosition.y)*0.5 + 0.5);

          vec4 matcapColor = mix(matcapColor2, matcapColor1, progress );
        `
        )
    }

    dogMaterial.onBeforeCompile = onBeforeCompile

    model.scene.traverse((child) => {
        if (child.name.includes("DOG")) {
            child.material = dogMaterial
        } else {
            child.material = branchMaterial
        }
    })

    const ThreeDModel = useRef(model)

    useGSAP(() => {

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "#center",
                endTrigger: "#section-3",
                start: "top top",
                end: "bottom bottom",
                // markers: true,
                scrub: true
            }
        })

        tl
            .to(ThreeDModel.current.scene.position, {
                z: "-=0.75",
                y: "+=0.1"
            })
            .to(ThreeDModel.current.scene.rotation, {
                x: `+=${Math.PI / 15}`
            })
            .to(ThreeDModel.current.scene.rotation, {
                y: `-=${Math.PI}`,

            }, "third")
            .to(ThreeDModel.current.scene.position, {
                x: "-=0.5",
                z: "+=0.6",
                y: "-=0.05"
            }, "third")

    }, [])

    useEffect(() => {

        document.querySelector(`.title[img-title="tomorrowland"]`).addEventListener("mouseenter", () => {
            material.current.uMatcap1.value = overlay19
            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelector(`.title[img-title="navy-pier"]`).addEventListener("mouseenter", () => {

            material.current.uMatcap1.value = overlay8

            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelector(`.title[img-title="msi-chicago"]`).addEventListener("mouseenter", () => {

            material.current.uMatcap1.value = overlay9

            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelector(`.title[img-title="phone"]`).addEventListener("mouseenter", () => {

            material.current.uMatcap1.value = overlay12,

                gsap.to(material.current.uProgress, {
                    value: 0.0,
                    duration: 0.3,
                    onComplete: () => {
                        material.current.uMatcap2.value = material.current.uMatcap1.value
                        material.current.uProgress.value = 1.0
                    }
                })
        })
        document.querySelector(`.title[img-title="kikk"]`).addEventListener("mouseenter", () => {

            material.current.uMatcap1.value = overlay10

            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelector(`.title[img-title="kennedy"]`).addEventListener("mouseenter", () => {

            material.current.uMatcap1.value = overlay8

            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelector(`.title[img-title="opera"]`).addEventListener("mouseenter", () => {

            material.current.uMatcap1.value = overlay13

            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })
        document.querySelector(`.titles`).addEventListener("mouseleave", () => {

            material.current.uMatcap1.value = overlay2

            gsap.to(material.current.uProgress, {
                value: 0.0,
                duration: 0.3,
                onComplete: () => {
                    material.current.uMatcap2.value = material.current.uMatcap1.value
                    material.current.uProgress.value = 1.0
                }
            })
        })

    }, [])


    return (
        <>
            <primitive object={model.scene} position={[0.25, -0.55, 0]} rotation={[0, Math.PI / 3.9, 0]} />
            <directionalLight position={[0, 5, 5]} color={0xFFFFFF} intensity={10} />
        </>
    )
}

export default Model