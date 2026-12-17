/**
 * Floating translucent GameSir Super Nova SVG Controller Overlay
 * - Pearl-white #f8fafc shell with cyan & coral grip RGB light bars
 * - Live LS/RS stick motion, live LT/RT fill bars, lit face/shoulder/dpad buttons
 * - Pulsing golden halo around tutorial-requested controls
 * - Dynamically swaps ABXY cap letters when Xbox <-> Switch layout toggles
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}, text = null) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  if (text !== null) el.textContent = text;
  return el;
}

export function createControllerOverlay(container) {
  let visible = true;
  let highlighted = new Set();

  const card = document.createElement('div');
  card.className = 'controller-shell-card';

  const svg = svgEl('svg', {
    viewBox: '0 0 280 182',
    width: '100%',
    height: 'auto',
    role: 'img',
    'aria-label': 'GameSir Super Nova controller live overlay',
  });

  // Defs for soft drop shadow & RGB glow gradients
  const defs = svgEl('defs');
  const cyanGrad = svgEl('linearGradient', { id: 'rgbCyan', x1: '0', y1: '0', x2: '0', y2: '1' });
  cyanGrad.append(
    svgEl('stop', { offset: '0%', 'stop-color': '#38bdf8' }),
    svgEl('stop', { offset: '100%', 'stop-color': '#34d399' })
  );
  const coralGrad = svgEl('linearGradient', { id: 'rgbCoral', x1: '0', y1: '0', x2: '0', y2: '1' });
  coralGrad.append(
    svgEl('stop', { offset: '0%', 'stop-color': '#fb7185' }),
    svgEl('stop', { offset: '100%', 'stop-color': '#fbbf24' })
  );
  defs.append(cyanGrad, coralGrad);
  svg.append(defs);

  // Trigger bars (LT / RT) above shoulders
  const ltTrack = svgEl('rect', { x: 44, y: 8, width: 58, height: 12, rx: 6, fill: '#dde7f0', stroke: '#ffffff', 'stroke-width': 1.5 });
  const ltFill = svgEl('rect', { x: 44, y: 8, width: 0, height: 12, rx: 6, fill: '#38bdf8' });
  const ltLabel = svgEl('text', { x: 73, y: 17.5, 'text-anchor': 'middle', 'font-size': 8.5, 'font-weight': 800, fill: '#334e68' }, 'LT');

  const rtTrack = svgEl('rect', { x: 178, y: 8, width: 58, height: 12, rx: 6, fill: '#dde7f0', stroke: '#ffffff', 'stroke-width': 1.5 });
  const rtFill = svgEl('rect', { x: 178, y: 8, width: 0, height: 12, rx: 6, fill: '#f59e0b' });
  const rtLabel = svgEl('text', { x: 207, y: 17.5, 'text-anchor': 'middle', 'font-size': 8.5, 'font-weight': 800, fill: '#334e68' }, 'RT');

  // Bumpers (LB / RB)
  const lbMesh = svgEl('rect', { x: 48, y: 24, width: 52, height: 11, rx: 5.5, fill: '#e8eff5', stroke: '#cbd8e4', 'stroke-width': 1.2 });
  const rbMesh = svgEl('rect', { x: 180, y: 24, width: 52, height: 11, rx: 5.5, fill: '#e8eff5', stroke: '#cbd8e4', 'stroke-width': 1.2 });

  // Ergonomic pearl-white GameSir Super Nova body silhouette
  const bodyPath = svgEl('path', {
    d: 'M 72 34 L 208 34 C 232 34 248 52 254 84 L 262 134 C 266 158 249 172 230 166 C 214 161 203 140 192 126 C 184 118 176 116 140 116 C 104 116 96 118 88 126 C 77 140 66 161 50 166 C 31 172 14 158 18 134 L 26 84 C 32 52 48 34 72 34 Z',
    fill: '#f8fafc',
    stroke: '#d6e3ee',
    'stroke-width': 2.5,
  });

  // Cyan left grip RGB strip & Coral right grip RGB strip
  const leftRgb = svgEl('path', {
    d: 'M 33 98 Q 25 124 31 148',
    fill: 'none',
    stroke: 'url(#rgbCyan)',
    'stroke-width': 5,
    'stroke-linecap': 'round',
  });
  const rightRgb = svgEl('path', {
    d: 'M 247 98 Q 255 124 249 148',
    fill: 'none',
    stroke: 'url(#rgbCoral)',
    'stroke-width': 5,
    'stroke-linecap': 'round',
  });

  // Subtle center GameSir home emblem & View/Menu pills
  const homeDot = svgEl('circle', { cx: 140, cy: 62, r: 8.5, fill: '#eef5fa', stroke: '#cbd8e4', 'stroke-width': 1.4 });
  const homeInner = svgEl('circle', { cx: 140, cy: 62, r: 3.5, fill: '#4cb7e8' });
  const selectBtn = svgEl('rect', { x: 112, y: 58, width: 12, height: 7, rx: 3.5, fill: '#dce6ef' });
  const startBtn = svgEl('rect', { x: 156, y: 58, width: 12, height: 7, rx: 3.5, fill: '#dce6ef' });

  // Left Stick socket + live knob
  const lsSocket = svgEl('circle', { cx: 74, cy: 70, r: 21, fill: '#e5eef5', stroke: '#cddbe7', 'stroke-width': 1.6 });
  const lsKnob = svgEl('circle', { cx: 74, cy: 70, r: 12.5, fill: '#ffffff', stroke: '#4cb7e8', 'stroke-width': 2.6 });

  // D-Pad (lower-left)
  const dpadGroup = svgEl('g');
  const dpadBase = svgEl('circle', { cx: 103, cy: 102, r: 16.5, fill: '#eaf1f7' });
  const dpU = svgEl('rect', { x: 99, y: 88, width: 8, height: 11, rx: 2.5, fill: '#cfdce7' });
  const dpD = svgEl('rect', { x: 99, y: 105, width: 8, height: 11, rx: 2.5, fill: '#cfdce7' });
  const dpL = svgEl('rect', { x: 89, y: 98, width: 11, height: 8, rx: 2.5, fill: '#cfdce7' });
  const dpR = svgEl('rect', { x: 106, y: 98, width: 11, height: 8, rx: 2.5, fill: '#cfdce7' });
  dpadGroup.append(dpadBase, dpU, dpD, dpL, dpR);

  // Right Stick socket + live knob (lower-right)
  const rsSocket = svgEl('circle', { cx: 174, cy: 102, r: 19, fill: '#e5eef5', stroke: '#cddbe7', 'stroke-width': 1.6 });
  const rsKnob = svgEl('circle', { cx: 174, cy: 102, r: 11.5, fill: '#ffffff', stroke: '#f5826f', 'stroke-width': 2.4 });

  // Face Buttons (fixed physical positions, dynamic magnetic ABXY labels)
  const faceSpec = {
    TOP: { cx: 206, cy: 52, color: '#e8a72b' },
    LEFT: { cx: 189, cy: 69, color: '#4da6e8' },
    RIGHT: { cx: 223, cy: 69, color: '#ed6f5d' },
    BOTTOM: { cx: 206, cy: 86, color: '#3bb98d' },
  };
  const faceNodes = {};
  const faceGroup = svgEl('g');
  for (const [key, pos] of Object.entries(faceSpec)) {
    const circle = svgEl('circle', {
      cx: pos.cx,
      cy: pos.cy,
      r: 10.5,
      fill: '#ffffff',
      stroke: pos.color,
      'stroke-width': 2.2,
    });
    const label = svgEl(
      'text',
      {
        x: pos.cx,
        y: pos.cy + 3.6,
        'text-anchor': 'middle',
        'font-size': 10,
        'font-weight': 900,
        fill: pos.color,
      },
      ''
    );
    faceNodes[key] = { circle, label, color: pos.color };
    faceGroup.append(circle, label);
  }

  // Tutorial Golden Pulsing Halo layer
  const haloLayer = svgEl('g');
  const haloSpecs = {
    LS: { type: 'circle', cx: 74, cy: 70, r: 25 },
    RS: { type: 'circle', cx: 174, cy: 102, r: 23 },
    BOTTOM: { type: 'circle', cx: 206, cy: 86, r: 14.5 },
    RIGHT: { type: 'circle', cx: 223, cy: 69, r: 14.5 },
    LEFT: { type: 'circle', cx: 189, cy: 69, r: 14.5 },
    TOP: { type: 'circle', cx: 206, cy: 52, r: 14.5 },
    LT: { type: 'rect', x: 40, y: 4, width: 66, height: 20, rx: 10 },
    RT: { type: 'rect', x: 174, y: 4, width: 66, height: 20, rx: 10 },
    DPAD: { type: 'circle', cx: 103, cy: 102, r: 20 },
  };
  const haloNodes = {};
  for (const [key, spec] of Object.entries(haloSpecs)) {
    const node = svgEl(spec.type, {
      ...spec,
      fill: 'none',
      stroke: '#f5b82e',
      'stroke-width': 3.4,
      class: 'ctrl-pulse-halo',
      visibility: 'hidden',
    });
    node.removeAttribute('type');
    haloNodes[key] = node;
    haloLayer.append(node);
  }

  svg.append(
    ltTrack,
    ltFill,
    ltLabel,
    rtTrack,
    rtFill,
    rtLabel,
    lbMesh,
    rbMesh,
    bodyPath,
    leftRgb,
    rightRgb,
    homeDot,
    homeInner,
    selectBtn,
    startBtn,
    lsSocket,
    lsKnob,
    dpadGroup,
    rsSocket,
    rsKnob,
    faceGroup,
    haloLayer
  );

  const footer = document.createElement('div');
  footer.className = 'controller-shell-footer';
  const layoutTag = document.createElement('span');
  layoutTag.textContent = 'Super Nova • Xbox';
  const hintTag = document.createElement('span');
  hintTag.textContent = 'Tab: Hide';
  footer.append(layoutTag, hintTag);

  card.append(svg, footer);
  container.append(card);

  function setVisible(next) {
    visible = Boolean(next);
    container.classList.toggle('hidden', !visible);
  }

  function setHighlighted(controls = []) {
    highlighted = new Set(controls);
    for (const [key, node] of Object.entries(haloNodes)) {
      node.setAttribute('visibility', highlighted.has(key) ? 'visible' : 'hidden');
    }
  }

  function update(inputState, inputApi) {
    if (!inputState) return;

    // Update dynamic magnetic ABXY labels & trigger names
    for (const key of ['BOTTOM', 'RIGHT', 'LEFT', 'TOP']) {
      const node = faceNodes[key];
      node.label.textContent = inputApi.getLabel(key);
      const isDown = Boolean(inputState.held[key]);
      node.circle.setAttribute('fill', isDown ? node.color : '#ffffff');
      node.label.setAttribute('fill', isDown ? '#ffffff' : node.color);
    }

    ltLabel.textContent = inputApi.getLabel('LT');
    rtLabel.textContent = inputApi.getLabel('RT');

    // Live LS / RS stick displacement
    lsKnob.setAttribute('cx', (74 + inputState.ls.x * 11).toFixed(1));
    lsKnob.setAttribute('cy', (70 + inputState.ls.y * 11).toFixed(1));
    lsKnob.setAttribute('fill', inputState.ls.mag > 0.08 ? '#e3f6ff' : '#ffffff');

    rsKnob.setAttribute('cx', (174 + inputState.rs.x * 10).toFixed(1));
    rsKnob.setAttribute('cy', (102 + inputState.rs.y * 10).toFixed(1));
    rsKnob.setAttribute('fill', inputState.rs.mag > 0.08 ? '#ffede8' : '#ffffff');

    // Live LT / RT fill bars (shows smooth charge ramp on RT too)
    const ltFrac = Math.min(1, Math.max(0, inputState.lt));
    const rtFrac = Math.min(1, Math.max(inputState.rt, inputState.rtCharge));
    ltFill.setAttribute('width', (58 * ltFrac).toFixed(1));
    rtFill.setAttribute('width', (58 * rtFrac).toFixed(1));

    // Bumpers & D-Pad & Menu buttons
    lbMesh.setAttribute('fill', inputState.held.LB ? '#4cb7e8' : '#e8eff5');
    rbMesh.setAttribute('fill', inputState.held.RB ? '#f5826f' : '#e8eff5');
    dpU.setAttribute('fill', inputState.held.DU ? '#4cb7e8' : '#cfdce7');
    dpD.setAttribute('fill', inputState.held.DD ? '#4cb7e8' : '#cfdce7');
    dpL.setAttribute('fill', inputState.held.DL ? '#4cb7e8' : '#cfdce7');
    dpR.setAttribute('fill', inputState.held.DR ? '#4cb7e8' : '#cfdce7');
    startBtn.setAttribute('fill', inputState.held.START ? '#4ecfa5' : '#dce6ef');
    selectBtn.setAttribute('fill', inputState.held.SELECT ? '#4ecfa5' : '#dce6ef');

    const modeName = inputState.layout === 'switch' ? 'Switch' : 'Xbox';
    const srcName = inputState.connected ? 'Gamepad' : 'Keyboard';
    layoutTag.textContent = `${srcName} • ${modeName}`;
  }

  return {
    setVisible,
    isVisible: () => visible,
    setHighlighted,
    update,
  };
}
