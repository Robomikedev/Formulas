// Local 3D Scene Overrides (managed by In-App 3D Scene Studio via start-dev.bat)
// Persisted scenes here render automatically on both localhost and GitHub Pages.
window.Scene3DOverrides = {
  "sphere-vol": {
    "id": "sphere-vol",
    "camera": {
      "yaw": -0.95,
      "pitch": 0.36,
      "zoom": 1,
      "autoRotateSpeed": 0.35
    },
    "showAxes": false,
    "showGrid": false,
    "objects": [
      {
        "id": "s1",
        "type": "sphere",
        "x": 0,
        "y": 0,
        "z": 0,
        "r": 1.35,
        "color": "accent",
        "fillOpacity": 0.1
      },
      {
        "id": "l1",
        "type": "line",
        "x1": 0,
        "y1": 0,
        "z1": 0,
        "x2": 1.35,
        "y2": 0,
        "z2": 0,
        "color": "accent",
        "strokeWidth": 2.4,
        "dotStart": true,
        "varKey": "r"
      },
      {
        "id": "t1",
        "type": "label",
        "x": 0.72,
        "y": 0,
        "z": 0.22,
        "text": "r",
        "color": "accent",
        "size": 22,
        "varKey": "r"
      }
    ]
  }
};
