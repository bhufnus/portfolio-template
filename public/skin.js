// The snakeskin behind the page, lit per pixel, seen through a sheet of liquid glass. Drawn with WebGL.
// It draws only when the light moves or the window changes, so an idle page costs nothing.

/** Overall brightness. 1 is as designed, 0 is black. */
const BRIGHTNESS = .4;
/** How heavy the shadows between and under the scales are. 0 is none, 1 is black. */
const SHADOWS = .85;
/** Strength of the fixed lights and reflections in the scales. */
const ROOM_LIGHT = .1;
/** How much of the skin is left at the top of the page. 0 fades to black, 1 does not fade. */
const TOP = .3;
/** Strength of the light that follows the mouse. */
const MOUSE_LIGHT = .4;
/** Roughly how far behind the mouse the light is, in milliseconds. */
const TRAIL_MS = 600;
/** Size of one scale, in CSS pixels. */
const SCALE_SIZE = 10;
/** Width of the dark gaps between scales. 1 is wide, 0 is none. */
const GAPS = .5;
/** How much the glass blurs the skin, in CSS pixels. 0 is clear. */
const GLASS_BLUR = 2;
/** How far the waves in the glass bend what is behind them, in CSS pixels. */
const GLASS_BEND = 18;
/** Strength of the highlights on the glass itself. */
const GLASS_SHINE = .35;
const MAX_PIXELS = 3_200_000;

const VERTEX = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uSize;    // CSS pixels
uniform float uRatio;  // device pixels per CSS pixel
uniform vec2 uLight;   // where the moving light is, 0 to 1
uniform float uBright;
uniform float uTop;
uniform float uMouse;
uniform float uScale;
uniform float uGaps;
uniform float uShadow;
uniform float uRoom;
uniform float uPale;
out vec4 color;

float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
float fbm(vec2 p) { return noise(p) * .55 + noise(p * 2.1 + 7.) * .3 + noise(p * 4.3 + 19.) * .15; }

// The body under the scales: slow, heavy folds.
float body(vec2 p) { return noise(p * .0032 + 3.) * 150. + noise(p * .0075 + 11.) * 34.; }

// Lets the rows of scales wander, as they do on a body that bends.
vec2 bend(vec2 p) { return p + vec2(noise(p * .004) - .5, noise(p * .004 + 40.) - .5) * 90.; }

// Height of the skin, in units of one scale. Each scale rises towards its tip and lies over the row below.
float skin(vec2 q, out vec2 id, out vec2 local) {
  float best = -.35; id = vec2(0); local = vec2(0);
  float row = floor(q.y / .5);
  for (float j = -2.; j <= 1.; j++) {
    float r = row + j, shift = mod(r, 2.) * .5, col = floor(q.x - shift + .5);
    for (float i = -1.; i <= 1.; i++) {
      vec2 cell = vec2(col + i, r);
      vec2 d = q - vec2(cell.x + shift, r * .5 + .25);
      vec2 s = vec2(d.x / .53, (d.y - .1) / .74);
      float edge = pow(abs(s.x), 1.55) + pow(abs(s.y), 1.55);
      if (edge >= 1.) continue;
      float k = hash(cell);
      float h = d.y * (.34 + .06 * k) + sqrt(1. - edge) * .2
        + exp(-d.x * d.x * 260.) * .035 * smoothstep(1., .5, edge) + k * .02;
      if (h > best) { best = h; id = cell + vec2(shift, 0); local = s; }
    }
  }
  return best;
}
float height(vec2 q) { vec2 a, b; return skin(q, a, b); }

// What the glossy scales reflect: a dark studio with a tall softbox, a strip light and a low warm glow.
vec3 room(vec3 r) {
  vec2 e = r.xy / (abs(r.z) + .35);
  vec2 a = abs(e - vec2(.62, -.55)) - vec2(.2, .42);
  vec2 b = abs(e - vec2(-.95, .1)) - vec2(.07, .75);
  float box = smoothstep(.16, -.04, max(a.x, a.y));
  float strip = smoothstep(.12, -.02, max(b.x, b.y));
  vec3 darkRoom = vec3(.95, .97, 1.) * box * 1.5 + vec3(.55, .95, .78) * strip * 1.1
    + vec3(.9, .2, .14) * smoothstep(.2, 1.5, e.y) * .28 + vec3(.014, .016, .018);
  vec3 lightRoom = vec3(.96, .94, .88) * box * .35 + vec3(.78, .84, .72) * strip * .18
    + vec3(.82, .70, .60) * smoothstep(.2, 1.5, e.y) * .08 + vec3(.72, .69, .62);
  return mix(darkRoom, lightRoom, uPale);
}

float ggx(float nh, float a) { float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (3.1416 * d * d); }

vec3 shade(vec2 p) {
  vec2 q = bend(p) / uScale, id, local, x1, x2;
  float h = skin(q, id, local);
  const float e = .018;
  vec2 slope = (vec2(height(q + vec2(e, 0)), height(q + vec2(0, e))) - h) / e;
  slope = clamp(slope, -2.2, 2.2);
  float b0 = body(p);
  vec2 fold = vec2(body(p + vec2(3, 0)) - b0, body(p + vec2(0, 3)) - b0) / 3.;
  // Fine wrinkles that run along each scale.
  vec2 grain = vec2(noise(q * vec2(17, 5)) - .5, noise(q * vec2(15, 6) + 9.) - .5) * .1;
  vec3 n = normalize(vec3(-slope * .8 - fold * .9 - grain, 1.));
  vec3 v = vec3(0, 0, 1);

  // Colour belongs to the whole scale, as it does on a real snake.
  vec2 at = id * vec2(1., .5), seed = at * .16;
  float saddle = smoothstep(.45, .55, fbm(seed + 2.) + (hash(id) - .5) * .09);
  float side = smoothstep(.25, .75, p.x / uSize.x + (fbm(at * .07 + 30.) - .5) * .9);
  vec3 darkTint = mix(vec3(.013, .088, .038), vec3(.092, .006, .008), side);
  vec3 lightTint = mix(vec3(.58, .66, .48), vec3(.72, .58, .44), side);
  vec3 tint = mix(darkTint, lightTint, uPale);
  vec3 darkBase = mix(vec3(.020, .021, .022), darkTint, saddle);
  vec3 lightBase = mix(vec3(.96, .93, .87), lightTint, saddle);
  vec3 base = mix(darkBase, lightBase, uPale) * mix(.65 + .7 * hash(id + 5.), .84 + .16 * hash(id + 5.), uPale);
  base *= mix(mix(1.15, .45, smoothstep(.35, 1., length(local))), mix(1.08, .70, smoothstep(.35, 1., length(local))), uPale);

  float gap = smoothstep(-.12 - .2 * (1. - uGaps), mix(-.1, .24, uGaps), h);
  gap = mix(gap, mix(.08, 1., gap), uPale);
  float rough = mix(.24, .4, noise(q * 9.)) + .1 * (1. - saddle);
  float fres = .045 + .955 * pow(1. - max(dot(n, v), 0.), 5.);

  // Reflections, with the slight rainbow sheen of real scales.
  vec3 film = .5 + .5 * cos(6.283 * (vec3(0., .33, .67) + n.x * .7 + n.y * .5 + hash(id) * .15));
  vec3 c = room(reflect(-v, n)) * fres * mix(vec3(1), film * 1.6, .28) * 2.4 * uRoom;

  vec3 pos = vec3(p, b0 * .5 + h * uScale * .5);
  vec3 lamp[2] = vec3[2](vec3(uLight * uSize, 330.), vec3(uSize * vec2(.06, 1.02), 260.));
  vec3 glow[2] = vec3[2](vec3(1., .93, .84) * uMouse, vec3(.62, .9, .8) * .9 * uRoom);
  for (int i = 0; i < 2; i++) {
    vec3 to = lamp[i] - pos; float dist = length(to); vec3 l = to / dist, hv = normalize(l + v);
    float nl = max(dot(n, l), 0.);
    float fall = 1. / (1. + pow(dist / 520., 2.));
    // The neighbouring scale blocks the light where it stands higher in the light's direction.
    float block = smoothstep(.3, .02, height(q + l.xy * .13) - h);
    float spec = ggx(max(dot(n, hv), 0.), rough * rough) * (.045 + .955 * pow(1. - max(dot(hv, v), 0.), 5.));
    c += glow[i] * nl * fall * mix(1. - uShadow, 1., block) * (base * mix(2.6, 1.15, uPale) + min(spec, 6.) * .55);
  }
  c += base * mix(.12, 1.08, uPale);
  // Each scale darkens towards its root, where the next one lies over it.
  float under = mix(1. - uShadow, 1., smoothstep(-.02, .42, h));
  under = mix(under, mix(.64, 1., under), uPale);
  return c * gap * under;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uRatio - gl_FragCoord.y);
  vec3 c = (shade((px + vec2(-.25, -.12)) / uRatio) + shade((px + vec2(.25, .12)) / uRatio)) * .5;
  vec2 p = px / uRatio;

  // The upper half is dimmer, but never black.
  float fade = mix(uTop, 1., smoothstep(.36, 1., p.y / uSize.y + (noise(p * .004 + 70.) - .5) * .12));
  vec3 darkTone = pow(c * .62, vec3(1.25)) * fade * uBright; // deeper blacks between the highlights
  vec3 lightTone = clamp(c, 0., 1.) * uBright;
  lightTone = mix(vec3(.96, .93, .87), lightTone, mix(.98, 1., fade));
  c = mix(darkTone, lightTone, uPale);
  // Text sits in the middle column, so highlights are held lower there than in the margins.
  float beside = smoothstep(590., 680., abs(p.x - uSize.x * .5));
  float limit = mix(mix(.12, .5, beside), mix(.86, .98, beside), uPale);
  float lum = dot(c, vec3(.2126, .7152, .0722));
  c /= 1. + lum / limit;
  c += mix(.0022, .0, uPale);
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
  color = vec4(c + (hash(px) - .5) / 255., 1.);
}`;

// The glass: bends and blurs the skin behind it, and catches the light on its own waves.
const GLASS = `#version 300 es
precision highp float;
uniform sampler2D uSkin;
uniform vec2 uSize;
uniform float uRatio;
uniform vec2 uLight;
uniform float uBlur;
uniform float uDetail; // pixels of the skin picture per CSS pixel
uniform float uBend;
uniform float uShine;
uniform float uTop;
uniform float uPale;
out vec4 color;

float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// Smoother than the skin's noise: glass shows every crease.
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
float liquid(vec2 p) {
  p += vec2(noise(p * .0031 + 5.), noise(p * .0031 + 23.)) * 190.;
  return noise(p * .0052) * .74 + noise(p * .0115 + 8.) * .26;
}
vec3 behind(vec2 p, float lod) {
  vec3 c = textureLod(uSkin, vec2(p.x, uSize.y - p.y) / uSize, lod).rgb;
  return mix(c * c, c, uPale); // dark mode keeps linear spread; light keeps the scale contrast
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uRatio - gl_FragCoord.y), p = px / uRatio;
  const float e = 3.;
  float h = liquid(p);
  vec2 slope = vec2(liquid(p + vec2(e, 0)) - liquid(p - vec2(e, 0)), liquid(p + vec2(0, e)) - liquid(p - vec2(0, e))) / (2. * e) * 95.;
  vec3 n = normalize(vec3(-slope, 1.));

  vec2 bent = p - slope * uBend;
  float radius = uBlur * mix(.7, 1.3, h) * mix(1., .4, uPale), lod = max(0., log2(max(radius * uDetail, .01) / 3.));
  vec3 c = vec3(0);
  for (float i = 0.; i < 20.; i++) {
    float a = i * 2.39996;
    vec2 tap = vec2(cos(a), sin(a)) * sqrt((i + .5) / 20.) * radius;
    // Red and blue bend a little differently, as in real glass.
    vec3 one = behind(bent + tap - slope * 1.6, lod), two = behind(bent + tap + slope * 1.6, lod);
    c += vec3(one.r, (one.g + two.g) * .5, two.b);
  }
  c /= 20.;

  float fade = mix(uTop, 1., smoothstep(.2, .9, p.y / uSize.y));
  // A window high on the left, a dimmer one on the right, and the light that follows the mouse.
  float key = max(dot(n, normalize(vec3(-.32, -.42, 1.))), 0.);
  float fill = max(dot(n, normalize(vec3(.4, .22, 1.))), 0.);
  vec3 to = vec3(uLight * uSize, 420.) - vec3(p, 0.);
  float lamp = max(dot(n, normalize(normalize(to) + vec3(0, 0, 1))), 0.) ;
  float near = 1. / (1. + pow(length(to.xy) / 380., 2.));
  vec3 shine = vec3(.86, .95, 1.) * (pow(key, 60.) * .010 + pow(key, 900.) * .035)
    + vec3(.8, 1., .92) * (pow(fill, 70.) * .005 + pow(fill, 1100.) * .016)
    + vec3(1., .94, .86) * (pow(lamp, 90.) * .010 + pow(lamp, 1400.) * .035) * near;
  c = mix(c * 1.25, c, uPale) + (shine + vec3(.0016, .0019, .0020)) * uShine * fade * mix(1., .22, uPale);

  // Text sits in the middle column, so the light is held lower there than in the margins.
  float beside = smoothstep(650., 740., abs(p.x - uSize.x * .5));
  c /= 1. + dot(c, vec3(.2126, .7152, .0722)) / mix(mix(.036, .3, beside), mix(.62, .90, beside), uPale);
  if (uPale < .5) c = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
  color = vec4(c + (hash(px) - .5) / 255., 1.);
}`;

function build(gl, fragment) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  return program;
}

function start() {
  const canvas = document.createElement('canvas');
  canvas.className = 'skin';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false });
  if (!gl) return; // The plain dark page stays.
  const pass = (fragment, numbers) => {
    const program = build(gl, fragment);
    const at = (name) => gl.getUniformLocation(program, name);
    gl.useProgram(program);
    for (const [name, value] of Object.entries(numbers)) gl.uniform1f(at(name), value);
    return { program, size: at('uSize'), ratio: at('uRatio'), light: at('uLight'), detail: at('uDetail'), mode: at('uPale'), bright: at('uBright'), top: at('uTop') };
  };
  const skin = pass(FRAGMENT, { uBright: BRIGHTNESS, uScale: SCALE_SIZE, uGaps: GAPS, uShadow: SHADOWS, uRoom: ROOM_LIGHT, uTop: TOP, uMouse: MOUSE_LIGHT, uPale: 0 });
  const glass = pass(GLASS, { uBlur: GLASS_BLUR, uBend: GLASS_BEND, uShine: GLASS_SHINE, uTop: TOP, uPale: 0 });

  // The skin is drawn into this picture, and the glass looks at it.
  const picture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, picture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const target = gl.createFramebuffer();
  let inner = { w: 0, h: 0 };
  document.body.prepend(canvas);

  const dark = {
    get matches() { return document.documentElement.classList.contains('dark'); },
    addEventListener(type, fn) {
      if (type !== 'change') return;
      new MutationObserver(fn).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }
  };
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const light = { x: .72, y: .8 };
  const goal = { ...light };
  let frame = 0;
  let last = 0;

  function paint(layer, into, w, h) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, into);
    gl.viewport(0, 0, w, h);
    gl.useProgram(layer.program);
    gl.uniform2f(layer.size, canvas.clientWidth, canvas.clientHeight);
    gl.uniform1f(layer.ratio, h / canvas.clientHeight);
    gl.uniform2f(layer.light, light.x, light.y);
    gl.uniform1f(layer.detail, inner.h / canvas.clientHeight);
    gl.uniform1f(layer.mode, dark.matches ? 0 : 1);
    if (layer.bright) gl.uniform1f(layer.bright, dark.matches ? BRIGHTNESS : 1);
    if (layer.top) gl.uniform1f(layer.top, dark.matches ? TOP : .96);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function draw() {
    if (!canvas.clientWidth) return;
    if (dark.matches) {
      paint(skin, target, inner.w, inner.h);
      gl.generateMipmap(gl.TEXTURE_2D);
      paint(glass, null, canvas.width, canvas.height);
    } else {
      // Light mode keeps the scale contrast; the dark glass limiter muddies it.
      paint(skin, null, canvas.width, canvas.height);
    }
  }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const r = Math.min(devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (w * h)));
    canvas.width = Math.round(w * r);
    canvas.height = Math.round(h * r);
    // The skin is drawn finer than the screen, so small scales stay crisp and do not shimmer.
    const s = Math.min(2, Math.sqrt(MAX_PIXELS / (w * h)));
    inner = { w: Math.round(w * s), h: Math.round(h * s) };
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, inner.w, inner.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, picture, 0);
    draw();
  }
  function glide(now) {
    // By the clock, so it is as slow on a fast screen as on a normal one.
    const part = 1 - Math.exp(-Math.min(50, now - last) / TRAIL_MS);
    last = now;
    light.x += (goal.x - light.x) * part;
    light.y += (goal.y - light.y) * part;
    draw();
    frame = Math.hypot(goal.x - light.x, goal.y - light.y) > .002 ? requestAnimationFrame(glide) : 0;
  }

  addEventListener('resize', resize);
  dark.addEventListener('change', resize);
  addEventListener('pointermove', (event) => {
    if (still.matches || event.pointerType === 'touch') return;
    goal.x = event.clientX / innerWidth;
    goal.y = .2 + .75 * (event.clientY / innerHeight);
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(glide);
    }
  }, { passive: true });
  canvas.addEventListener('webglcontextlost', () => { cancelAnimationFrame(frame); canvas.remove(); });
  resize();
}

try {
  start();
} catch (error) {
  console.error('The background could not be drawn.', error);
}
