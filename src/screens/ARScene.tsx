// // import React, { useEffect, useRef } from "react";
// // import * as THREE from "three";
// // import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
// // import { ARButton } from "three/examples/jsm/webxr/ARButton.js";

// // export default function ARScene({ modelUrl }: { modelUrl: string }) {
// //   const containerRef = useRef<HTMLDivElement>(null);

// //   useEffect(() => {
// //     if (!containerRef.current) return;

// //     const scene = new THREE.Scene();

// //     const camera = new THREE.PerspectiveCamera(
// //       70,
// //       window.innerWidth / window.innerHeight,
// //       0.01,
// //       50
// //     );

// //     const renderer = new THREE.WebGLRenderer({
// //       antialias: true,
// //       alpha: true,
// //     });

// //     renderer.setSize(window.innerWidth, window.innerHeight);
// //     renderer.xr.enabled = true;

// //     containerRef.current.appendChild(renderer.domElement);

// //     document.body.appendChild(
// //       ARButton.createButton(renderer, { requiredFeatures: ["hit-test"] })
// //     );

// //     /* ---------- LIGHTING ---------- */

// //     scene.add(new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1));
// //     scene.add(new THREE.AmbientLight(0xffffff, 1.5));

// //     const dir = new THREE.DirectionalLight(0xffffff, 1);
// //     dir.position.set(1, 2, 3);
// //     scene.add(dir);

// //     /* ---------- MODEL ---------- */

// //     const loader = new GLTFLoader();
// //     let model: THREE.Object3D | null = null;

// //     loader.load(modelUrl, (gltf) => {
// //       model = gltf.scene;

// //       // Smaller default size
// //       model.scale.set(0.4, 0.4, 0.4);

// //       // Appear in front of camera
// //       model.position.set(0, -0.2, -1);

// //       scene.add(model);
// //     });

// //     /* ---------- TOUCH INTERACTIONS ---------- */

// //     let lastTouchX = 0;
// //     let lastTouchY = 0;
// //     let previousDistance = 0;
// //     let previousAngle = 0;

// //     function getDistance(t1: any, t2: any) {
// //       const dx = t1.pageX - t2.pageX;
// //       const dy = t1.pageY - t2.pageY;
// //       return Math.sqrt(dx * dx + dy * dy);
// //     }

// //     function getAngle(t1: any, t2: any) {
// //       return Math.atan2(t2.pageY - t1.pageY, t2.pageX - t1.pageX);
// //     }

// //     renderer.domElement.addEventListener("touchstart", (e: any) => {
// //       if (!model) return;

// //       if (e.touches.length === 1) {
// //         lastTouchX = e.touches[0].pageX;
// //         lastTouchY = e.touches[0].pageY;
// //       }

// //       if (e.touches.length === 2) {
// //         previousDistance = getDistance(e.touches[0], e.touches[1]);
// //         previousAngle = getAngle(e.touches[0], e.touches[1]);
// //       }
// //     });

// //     renderer.domElement.addEventListener("touchmove", (e: any) => {
// //       if (!model) return;

// //       /* ----- MOVE ----- */
// //       if (e.touches.length === 1) {
// //         const dx = e.touches[0].pageX - lastTouchX;
// //         const dy = e.touches[0].pageY - lastTouchY;

// //         model.position.x += dx * 0.002;
// //         model.position.y -= dy * 0.002;

// //         lastTouchX = e.touches[0].pageX;
// //         lastTouchY = e.touches[0].pageY;
// //       }

// //       /* ----- PINCH SCALE ----- */
// //       if (e.touches.length === 2) {
// //         const distance = getDistance(e.touches[0], e.touches[1]);
// //         const scaleFactor = distance / previousDistance;

// //         const newScale = THREE.MathUtils.clamp(
// //           model.scale.x * scaleFactor,
// //           0.2,
// //           2
// //         );

// //         model.scale.set(newScale, newScale, newScale);
// //         previousDistance = distance;

// //         /* ----- ROTATE ----- */

// //         const angle = getAngle(e.touches[0], e.touches[1]);
// //         const rotationDelta = angle - previousAngle;

// //         model.rotation.y += rotationDelta;

// //         previousAngle = angle;
// //       }
// //     });

// //     /* ---------- RENDER LOOP ---------- */

// //     renderer.setAnimationLoop(() => {
// //       renderer.render(scene, camera);
// //     });

// //     return () => {
// //       renderer.dispose();
// //     };
// //   }, [modelUrl]);

// //   return <div ref={containerRef} style={{ width: "100%", height: "100vh" }} />;
// // }

// import { useEffect, useRef } from "react";

// export default function ARModal({
//   modelUrl,
//   onClose,
// }: {
//   modelUrl: string;
//   onClose: () => void;
// }) {
//   const viewerRef = useRef<any>(null);

//   useEffect(() => {
//     const viewer = viewerRef.current;

//     if (!viewer) return;
//   }, []);

//   return (
//     <div
//       style={{
//         position: "fixed",
//         inset: 0,
//         background: "black",
//         zIndex: 9999,
//       }}
//     >
//       <button
//         onClick={onClose}
//         style={{
//           position: "absolute",
//           top: 20,
//           left: 20,
//           zIndex: 10000,
//           background: "white",
//           padding: "10px 14px",
//           borderRadius: "10px",
//         }}
//       >
//         Close
//       </button>

//       <button
//   onClick={() => viewerRef.current?.activateAR()}
//   style={{
//     position: "absolute",
//     bottom: 30,
//     left: "50%",
//     transform: "translateX(-50%)",
//     background: "#16A34A",
//     color: "white",
//     padding: "12px 20px",
//     borderRadius: "12px",
//     zIndex: 10000,
//   }}
// >
//   View on Table
// </button>

//       <model-viewer
//         ref={viewerRef}
//         src={modelUrl}
//         ar
//         ar-modes="scene-viewer webxr quick-look"
//         camera-controls
//         auto-rotate
//         ar-placement="floor"
//         style={{ width: "100%", height: "100vh" }}
//       />
//     </div>
//   );
// }