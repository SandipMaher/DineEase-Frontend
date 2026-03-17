import { useEffect, useRef, useState } from "react";
import "../../App.css";

export default function ARModal({
  modelUrl,
  onClose,
}: {
  modelUrl: string;
  onClose: () => void;
}) {
  const viewerRef = useRef<any>(null);
  const [loading, setLoading] = useState(true);

  const handleAR = () => {
    if (!viewerRef.current?.activateAR) {
      alert("AR not supported on this device");
      return;
    }

    viewerRef.current.activateAR();
  };


  useEffect(() => {
  if (!modelUrl) return;

  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "fetch";
  link.href = modelUrl;
  link.crossOrigin = "anonymous";

  document.head.appendChild(link);

  return () => {
    document.head.removeChild(link);
  };
}, [modelUrl]);

  useEffect(() => {
    setLoading(true);
  }, [modelUrl]);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const handleLoad = () => {
      setLoading(false);
    };

    viewer.addEventListener("load", handleLoad);

    return () => {
      viewer.removeEventListener("load", handleLoad);
    };
  }, [modelUrl]);

  // useEffect(() => {
  //   const viewer = viewerRef.current;
  //   if (!viewer) return;

  //   const openAR = () => {
  //     if (viewer.activateAR) {
  //       viewer.activateAR();
  //     }
  //   };

  //   // Wait until model is loaded
  //   viewer.addEventListener("load", openAR);

  //   return () => {
  //     viewer.removeEventListener("load", openAR);
  //   };
  // }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "black",
        zIndex: 9999,
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 10000,
          background: "white",
          padding: "10px 14px",
          borderRadius: "10px",
        }}
      >
        Close
      </button>

         {loading && (
  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      zIndex: 9000,
      pointerEvents: "none",
    }}
  >
    <img
  src="/foodimage.jpg"
  style={{
    width: 120,
    height: 120,        // important
    objectFit: "cover", // keeps image properly cropped
    borderRadius: "50%", // 👈 makes it a perfect circle
    marginBottom: 20,
    animation: "spin 3s linear infinite",
  }}
/>

    <p style={{ fontSize: 18 }}>Preparing your dish...</p>
  </div>
)}
      

      {/* <model-viewer
      poster="/ar-loading.jpg"
        ref={viewerRef}
        src={modelUrl}
        ar
        ar-modes="scene-viewer webxr quick-look"
        camera-controls
        auto-rotate
        shadow-intensity="1"
        environment-image="neutral"
        exposure="1"
        scale="0.5 0.5 0.5"
        onError={() => {
  alert("Failed to load 3D model");
  onClose();
}}
        style={{ width: "100%", height: "100vh" }}
      /> */}

      {/* @ts-ignore */}
<model-viewer
  ref={viewerRef}
  src={modelUrl}
  poster="/ar-loading.jpg"
  ar
  ar-modes="scene-viewer webxr quick-look"
  ar-placement="floor"
  scale="0.2 0.2 0.2"
  camera-controls
  touch-action="pan-y"
  camera-orbit="0deg 65deg 1.8m"
  camera-target="0m 0.05m 0m"
  min-camera-orbit="auto auto 60%"
  max-camera-orbit="auto 100deg auto"
  field-of-view="30deg"
  min-field-of-view="15deg"
  max-field-of-view="90deg"
  auto-rotate={!loading}
  rotation-per-second="8deg"
  shadow-intensity="1.6"
  environment-image="neutral"
  exposure="1"
  style={{ width: "100%", height: "100vh" }}
/>
      <button
        onClick={handleAR} disabled={loading}
        style={{
          position: "absolute",
          bottom: 30,
          left: "50%",
          transform: "translateX(-50%)",
          background: "#16A34A",
          color: "white",
          padding: "14px 24px",
          borderRadius: "14px",
          fontWeight: "600",
          zIndex: 10000,
        }}
      >
        🍽 View Dish
      </button>
    </div>
  );
}
