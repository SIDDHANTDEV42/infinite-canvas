# Architecture

Infinite Canvas uses a React and Vite frontend inside a Tauri desktop shell. React owns the application UI, routing between future local views and composition of canvas-adjacent controls. Vite provides the development server and production frontend build.

Tauri provides the native Windows application shell, window configuration, packaging path and future access to local desktop capabilities. The app does not use a backend server.

Excalidraw is the canvas engine. It will provide the core infinite-canvas editing behaviour, including drawing primitives, text, image support, selection, zooming, panning, undo and redo.

The custom application UI will be layered around the editor rather than replacing Excalidraw's core drawing model. Tool hubs, board navigation, import/export surfaces and desktop-specific controls should live in modular React components.

Future local persistence should be added through a dedicated adapter in the Tauri layer or a clearly isolated frontend storage library. Persistence code should not be mixed directly into drawing components.

The architecture should keep three concerns separate:

- Canvas engine: Excalidraw integration, editor state and canvas interactions.
- Board management: board metadata, active board selection, recovery state and import/export workflow.
- Desktop storage: local file access, automatic saving, backups and installer-safe application data locations.

No cloud backend, hosted database or browser-only runtime is part of the architecture.
