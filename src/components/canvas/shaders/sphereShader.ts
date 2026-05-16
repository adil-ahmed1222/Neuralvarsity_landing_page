export const sphereVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

export const sphereFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uIntensity;

  varying vec3 vNormal;
  varying vec3 vView;
  varying vec2 vUv;

  void main() {
    vec3 viewDir = normalize(vView);
    float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 2.5);

    vec3 peach = vec3(1.0, 0.65, 0.45);
    vec3 gold = vec3(1.0, 0.85, 0.55);
    vec3 core = vec3(1.0, 0.95, 0.9);

    vec3 col = mix(peach, gold, fresnel);
    col = mix(col, core, pow(fresnel, 0.5) * 0.4);

    float pulse = 0.85 + 0.15 * sin(uTime * 0.8);
    float alpha = fresnel * 0.55 * uOpacity * pulse * uIntensity;

    gl_FragColor = vec4(col, alpha);
  }
`;

export const sparkVertexShader = /* glsl */ `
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
    float t = uTime + aPhase * 6.28;
    pos += vec3(sin(t * 1.2) * 0.15, cos(t * 0.9) * 0.12, sin(t * 1.5) * 0.1);
    pos += vec3(uMouse.x, uMouse.y, 0.0) * 0.2 * uIntensity;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aScale * 120.0 / -mv.z;
    gl_PointSize = clamp(gl_PointSize, 0.5, 48.0);
    vColor = aColor;
    vAlpha = 0.5 + aScale * 0.5;
  }
`;

export const sparkFragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float glow = 1.0 - smoothstep(0.0, 0.5, d);
    gl_FragColor = vec4(vColor, glow * vAlpha * uOpacity);
  }
`;
