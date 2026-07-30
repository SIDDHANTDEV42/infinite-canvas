import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
import { Excalidraw } from "@excalidraw/excalidraw";
import { useCallback, useEffect, useRef } from "react";
import "./CanvasWorkspace.css";

function CanvasWorkspace() {
  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const excalidrawApiRef = useRef<ExcalidrawImperativeAPI | null>(null);

  useEffect(() => {
    workspaceRef.current?.focus();
  }, []);

  const handleExcalidrawApi = useCallback((api: ExcalidrawImperativeAPI) => {
    excalidrawApiRef.current = api;
  }, []);

  return (
    <section
      ref={workspaceRef}
      className="canvasWorkspace"
      aria-label="Infinite Canvas drawing workspace"
      tabIndex={-1}
    >
      <Excalidraw
        autoFocus
        excalidrawAPI={handleExcalidrawApi}
        name="Infinite Canvas"
        aiEnabled={false}
      />
    </section>
  );
}

export default CanvasWorkspace;
