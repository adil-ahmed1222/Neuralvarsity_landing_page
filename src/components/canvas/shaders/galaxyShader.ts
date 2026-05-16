export const galaxyVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform float uIntensity;

  attribute float aScale;
  attribute float aPhase;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    float dist = length(pos.xz);
    float angle = atan(pos.z, pos.x);

    float orbit = uTime * 0.12 + aPhase * 6.28318;
    float scrollOrbit = uScroll * 2.5;
    angle += orbit + scrollOrbit;

    float breathe = 1.0 + sin(uScroll * 3.14159 + dist * 0.8 + uTime * 0.4) * 0.12;
    float radius = dist * breathe;

    pos.x = cos(angle) * radius;
    pos.z = sin(angle) * radius;

    float wave = sin(uTime * 0.6 + dist * 1.5 + aPhase * 10.0 + uScroll * 5.0);
    pos.y += wave * 0.22 * uIntensity;

    vec2 mouseForce = uMouse * 0.55;
    float mouseFalloff = 1.0 - clamp(dist / 8.0, 0.0, 1.0);
    pos.x += mouseForce.x * mouseFalloff * 1.2;
    pos.y += mouseForce.y * mouseFalloff * 0.9;
    pos.z += mouseForce.x * 0.15 * mouseFalloff;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float sizeBoost = 1.0 + uScroll * 0.65 + uIntensity * 0.35;
    gl_PointSize = aScale * sizeBoost * (320.0 / -mvPosition.z);
    gl_PointSize = clamp(gl_PointSize, 0.4, 72.0);

    vColor = aColor;
    vAlpha = 0.25 + aScale * 0.75;
  }
`;

export const galaxyFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = 1.0 - smoothstep(0.0, 0.08, d);
    float glow = 1.0 - smoothstep(0.0, 0.5, d);
    float halo = 1.0 - smoothstep(0.2, 0.5, d);

    float alpha = (glow * 0.7 + halo * 0.3) * vAlpha * (0.5 + core * 1.2);
    vec3 color = vColor * (0.7 + core * 0.9) + vec3(0.15, 0.25, 0.6) * core;

    gl_FragColor = vec4(color, alpha);
  }
`;

export const nebulaVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const nebulaFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uIntensity;
  uniform vec2 uMouse;

  varying vec2 vUv;

  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec2 uv = vUv - 0.5;
    uv.x += uMouse.x * 0.08;
    uv.y += uMouse.y * 0.05;

    float dist = length(uv);
    float pulse = 0.5 + 0.5 * sin(uTime * 0.3 + uScroll * 4.0);

    vec3 blue = vec3(0.1, 0.35, 0.95);
    vec3 purple = vec3(0.55, 0.15, 0.85);
    vec3 col = mix(blue, purple, smoothstep(0.2, 0.9, dist + pulse * 0.1));

    float alpha = smoothstep(0.95, 0.15, dist) * (0.08 + uIntensity * 0.12 + uScroll * 0.08);
    alpha *= 0.35 + noise(uv * 8.0 + uTime * 0.05) * 0.15;

    gl_FragColor = vec4(col, alpha);
  }
`;
