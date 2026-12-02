Drop real 3D car models here as .glb files named by car id, e.g.  urus.glb, m2.glb, supra.glb, tmax.glb, jet.glb
Run the game through server.js (http://localhost:8080) - models load automatically (file:// uses the built-in cars).

Export from Blender: File > Export > glTF 2.0 (.glb), +Y Up ON, Apply Modifiers ON, Compression (Draco) OFF.
Name things so the game understands them:
  - body paint material: "paint" / "body" / "carpaint"  -> gets the car colour (and gold for #1)
  - glass material: "glass" / "window"                 -> dark tinted reflective glass
  - lights material: "light" / "lamp" (or emissive)    -> glows
  - 4 wheel objects: names containing "wheel" / "tire" -> spin in the race (2 for bikes)
Keep each car under ~60k triangles for smooth streaming.
Optional models.json:  { "urus": { "file": "lambo.glb", "rotate": 180, "paint": false, "scale": 1 } }
  rotate = degrees if the car faces backwards, paint:false keeps the model's own colours.
Only use models you're allowed to use on stream (your own, CC-BY with credit, or bought with a commercial licence).
