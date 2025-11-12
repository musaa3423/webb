# 3D Teeth Model Viewer

A professional React application for viewing 3D human teeth models in .glb format with interactive features.

## Features

- 360-degree rotation of the teeth model
- Zoom in/out functionality
- Pan functionality
- Click on any tooth to isolate and view it separately
- Toggle between full view and isolated tooth view

## Getting Started

1. Place your 3D teeth model (in .glb format) in the `public/models/` directory
2. Rename your model file to `teeth_model.glb`
3. Install dependencies: `npm install`
4. Start the development server: `npm start`

## How to Use

- **Rotate**: Click and drag to rotate the model in any direction
- **Zoom**: Use mouse wheel to zoom in and out
- **Pan**: Hold right-click and drag to pan the view
- **Isolate Tooth**: Click on any tooth to view it in isolation mode
- **Return to Full View**: Click the "Return to Full View" button or click on the same tooth again

## Technical Details

This application uses:
- React for UI components
- Three.js for 3D rendering
- React Three Fiber as the React renderer for Three.js
- React Three Drei for useful helpers and abstractions

## Requirements

- Node.js (v14 or higher)
- npm or yarn

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm test`

Launches the test runner in the interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.