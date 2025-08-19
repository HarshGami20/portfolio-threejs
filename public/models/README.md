# 3D Models Directory

This directory is for storing 3D models in GLB/GLTF format that will be used in your portfolio projects.

## Supported Formats

- **GLB** (recommended) - Binary format, smaller file size
- **GLTF** - JSON format, human-readable

## Adding Models

1. Place your `.glb` or `.gltf` files in this directory
2. Reference them in your project data (`data/projects.json`):

```json
{
  "name": "Project Name",
  "model": "/models/your-model.glb"
}
```

## Model Guidelines

- **File Size**: Keep models under 5MB for optimal performance
- **Polygon Count**: Aim for under 50k polygons for web use
- **Textures**: Use compressed textures (JPEG/PNG)
- **Optimization**: Use tools like Blender to optimize models

## Example Models

You can find free 3D models on:
- [Sketchfab](https://sketchfab.com/)
- [TurboSquid](https://www.turbosquid.com/)
- [BlendSwap](https://www.blendswap.com/)

## Performance Tips

- Use LOD (Level of Detail) for complex models
- Implement progressive loading for large models
- Consider using draco compression for geometry
- Cache models in the browser for repeated use

## Current Models

- `hero.glb` - Hero scene model (placeholder)
- Add your own models here...
