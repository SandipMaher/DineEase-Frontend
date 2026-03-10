import { useEffect, useRef } from "react";

export default function ARModal({
  modelUrl,
  onClose,
}: {
  modelUrl: string;
  onClose: () => void;
}) {
  const viewerRef = useRef<any>(null);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const openAR = () => {
      if (viewer.activateAR) {
        viewer.activateAR();
      }
    };

    // Wait until model is loaded
    viewer.addEventListener("load", openAR);

    return () => {
      viewer.removeEventListener("load", openAR);
    };
  }, []);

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

      <model-viewer
        ref={viewerRef}
        src={modelUrl}
        ar
        ar-modes="scene-viewer webxr quick-look"
        camera-controls
        auto-rotate
        ar-placement="floor"
        scale="0.5 0.5 0.5"
        loading="eager"
        style={{ width: "100%", height: "100vh" }}
      >
        <div slot="poster">Loading AR...</div>
      </model-viewer>
    </div>
  );
}