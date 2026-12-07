import geometry from "./prism-geometry.json";

const colors = ["#a84bff", "#4bffc4", "#25ee84", "#4091ff"];
const clamp = (value) => Math.min(1, Math.max(0, value));

export function paintPrism(ctx, centerX, centerY, angle, scale, opacity) {
  if (opacity <= 0) return;

  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const points = geometry.vertices.map(([x, y, z]) => {
    const depth = z * cos - x * sin;
    return {
      x: centerX + (x * cos + z * sin) * scale,
      y: centerY - y * scale,
      depth,
    };
  });

  const faces = geometry.faces.map((indices, index) => {
    const vertices = indices.map((vertex) => points[vertex]);
    const depth = vertices.reduce((total, point) => total + point.depth, 0) / vertices.length;
    return { vertices, depth, index };
  }).sort((a, b) => a.depth - b.depth);

  ctx.lineWidth = 0.8;
  ctx.lineJoin = "round";
  for (const { vertices, depth, index } of faces) {
    ctx.beginPath();
    vertices.forEach(({ x, y }, i) => {
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();

    const offset = Math.sin(angle + index) * scale * 0.44;
    const prismLight = ctx.createLinearGradient(centerX - scale + offset, centerY - scale, centerX + scale + offset, centerY + scale);
    prismLight.addColorStop(0, "#120b23");
    prismLight.addColorStop(0.28, colors[index % colors.length]);
    prismLight.addColorStop(0.48, "#99efdb");
    prismLight.addColorStop(0.59, colors[(index + 2) % colors.length]);
    prismLight.addColorStop(0.84, "#0b0c1a");
    ctx.globalAlpha = opacity * (0.32 + clamp(depth + 0.5) * 0.28);
    ctx.fillStyle = prismLight;
    ctx.fill();

    const reflection = ctx.createLinearGradient(
      centerX - scale * 0.9 - offset,
      centerY + scale * 0.7,
      centerX + scale * 0.9 - offset,
      centerY - scale * 0.4,
    );
    reflection.addColorStop(0.25, "transparent");
    reflection.addColorStop(0.46, colors[(index + 1) % colors.length]);
    reflection.addColorStop(0.53, "#e5fff3");
    reflection.addColorStop(0.71, "transparent");
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = opacity * (0.16 + clamp(depth + 0.3) * 0.32);
    ctx.fillStyle = reflection;
    ctx.fill();
    ctx.restore();

    ctx.globalAlpha = opacity * (0.3 + clamp(depth + 0.4) * 0.45);
    ctx.strokeStyle = "#d6ebfb";
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
