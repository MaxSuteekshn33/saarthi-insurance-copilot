// Calm particle wave behind the hero (three.js). Fails silently if the CDN is unreachable.
const canvas = document.getElementById('heroCanvas');
const still = window.SAARTHI && window.SAARTHI.STILL;
if (canvas) {
  import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js').then(THREE => {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, 1, .1, 100);
    camera.position.set(0, 3.6, 9.5); camera.lookAt(0, 0, 0);

    const COLS = 110, ROWS = 46, N = COLS * ROWS;
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    const cA = new THREE.Color('#292075'), cB = new THREE.Color('#00b5ef');
    for (let i = 0; i < COLS; i++) for (let j = 0; j < ROWS; j++) {
      const k = (i * ROWS + j) * 3;
      pos[k] = (i / (COLS - 1) - .5) * 26; pos[k + 2] = (j / (ROWS - 1) - .5) * 12;
      const c = cA.clone().lerp(cB, i / COLS); col[k] = c.r; col[k + 1] = c.g; col[k + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({ size: .05, vertexColors: true, transparent: true, opacity: .55, sizeAttenuation: true });
    const pts = new THREE.Points(geo, mat); pts.position.y = -2.2; scene.add(pts);

    let mx = 0, my = 0, t = 0, on = true;
    addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    document.addEventListener('view', e => { const was = on; on = e.detail === 'home'; if (on && !was && !still) requestAnimationFrame(frame); });
    function size() { const r = canvas.parentElement.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); }
    addEventListener('resize', size); size();
    function wave() {
      const p = geo.attributes.position.array;
      for (let i = 0; i < COLS; i++) for (let j = 0; j < ROWS; j++) {
        const k = (i * ROWS + j) * 3;
        p[k + 1] = Math.sin(i * .16 + t) * .55 + Math.cos(j * .28 + t * .8) * .4 + Math.sin((i + j) * .08 + t * .5) * .3;
      }
      geo.attributes.position.needsUpdate = true;
    }
    function frame() {
      if (!on) return;
      t += .006; wave();
      pts.rotation.y += (mx * .12 - pts.rotation.y) * .04;
      camera.position.y += (3.6 - my * .8 - camera.position.y) * .04; camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      if (!still) requestAnimationFrame(frame);
    }
    t = 1.2; frame();
  }).catch(() => { canvas.style.display = 'none'; });
}
