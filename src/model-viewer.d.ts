import type { HTMLAttributes } from "react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": HTMLAttributes<HTMLElement> & {
        src?: string;
        ar?: boolean;
        autoplay?: boolean;
        cameraControls?: boolean;
        exposure?: string;
      };
    }
  }
}

export {};