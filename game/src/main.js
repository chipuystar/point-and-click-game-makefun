/**
 * Warung Malam — a short original point-and-click adventure.
 * Night warung (Indonesian street-food stall). Find the missing sambal recipe
 * by clicking hotspots, talking to Mama, and combining two inventory items.
 *
 * Screens: title → play (one scene) → win.
 * Query: ?shot=title|scene|inventory|win  for screenshot staging.
 */
import { createRenderer } from './render.js';
import { createWorld } from './world.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld();
const renderer = createRenderer(canvas);

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

function setStatus(msg) {
  if (status) status.textContent = msg || '';
}

function stageShot(name) {
  if (name === 'title') {
    world.screen = 'title';
  } else if (name === 'scene') {
    world.screen = 'play';
    world.dialogue = 'The night warung smells of chili and charcoal.';
  } else if (name === 'inventory') {
    world.screen = 'play';
    world.flags.hasMortar = true;
    world.flags.hasChili = true;
    world.dialogue = 'You hold a stone mortar and a handful of dried chili.';
  } else if (name === 'win') {
    world.screen = 'win';
    world.flags.hasMortar = true;
    world.flags.hasChili = true;
    world.flags.recipeFound = true;
  } else {
    world.screen = 'play';
  }
  let painted = 0;
  function paint() {
    renderer.draw(world);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function hitTest(mx, my) {
  const hotspots = renderer.getHotspots(world);
  for (const h of hotspots) {
    if (mx >= h.x && mx <= h.x + h.w && my >= h.y && my <= h.y + h.h) return h.id;
  }
  return null;
}

function onClick(ev) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const mx = (ev.clientX - rect.left) * scaleX;
  const my = (ev.clientY - rect.top) * scaleY;

  if (world.screen === 'title') {
    world.screen = 'play';
    world.dialogue = 'Mama looks worried. "Someone took the sambal recipe."';
    setStatus('Game started. Click hotspots to investigate.');
    renderer.draw(world);
    return;
  }
  if (world.screen === 'win') {
    world.screen = 'title';
    world.reset();
    renderer.draw(world);
    return;
  }

  const id = hitTest(mx, my);
  if (!id) {
    world.dialogue = 'Nothing useful here.';
    renderer.draw(world);
    return;
  }

  if (id === 'mama') {
    if (world.flags.recipeFound) {
      world.dialogue = '"You found it! The warung is saved."';
    } else if (world.flags.hasMortar && world.flags.hasChili) {
      world.dialogue = '"Use the mortar with the chili — that is how we make the paste."';
    } else if (world.flags.hasMortar) {
      world.dialogue = '"You have the mortar. Still need the dried chili from the shelf."';
    } else if (world.flags.hasChili) {
      world.dialogue = '"Good chili. Now find the stone mortar under the counter."';
    } else {
      world.dialogue = '"Look around. The mortar and the chili are still here."';
    }
  } else if (id === 'shelf') {
    if (world.flags.hasChili) {
      world.dialogue = 'The spice shelf is empty of chili now.';
    } else {
      world.flags.hasChili = true;
      world.dialogue = 'You take a handful of dried red chili.';
      setStatus('Picked up dried chili.');
    }
  } else if (id === 'counter') {
    if (world.flags.hasMortar) {
      world.dialogue = 'Only oil stains remain under the counter.';
    } else {
      world.flags.hasMortar = true;
      world.dialogue = 'You pull out a worn stone mortar and pestle.';
      setStatus('Picked up stone mortar.');
    }
  } else if (id === 'combine') {
    if (world.flags.hasMortar && world.flags.hasChili && !world.flags.recipeFound) {
      world.flags.recipeFound = true;
      world.dialogue = 'You grind the chili. A folded paper falls out — the recipe!';
      setStatus('Recipe found!');
      setTimeout(() => {
        world.screen = 'win';
        renderer.draw(world);
      }, 1200);
    } else if (world.flags.recipeFound) {
      world.dialogue = 'The recipe is already safe.';
    } else {
      world.dialogue = 'You need both the mortar and the chili first.';
    }
  }

  renderer.draw(world);
}

function onMove(ev) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const mx = (ev.clientX - rect.left) * scaleX;
  const my = (ev.clientY - rect.top) * scaleY;
  const id = hitTest(mx, my);
  canvas.style.cursor = id ? 'pointer' : 'default';
}

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  renderer.resize(canvas.width, canvas.height);
  renderer.draw(world);
}

if (shot) {
  resize();
  stageShot(shot);
} else {
  canvas.addEventListener('click', onClick);
  canvas.addEventListener('mousemove', onMove);
  window.addEventListener('resize', resize);
  resize();
  setStatus('Warung Malam. Click to begin.');
}
