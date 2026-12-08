import assert from 'node:assert/strict';
import { spring, stepSpring } from '../spring.mjs';

// The same elapsed time must produce the same trajectory at 60 and 120 Hz.
function simulate(hz) {
  const state = spring(0);
  for (let i = 0; i < hz / 2; i++) stepSpring(state, 1, 1 / hz);
  return state;
}
assert.ok(Math.abs(simulate(60).value - simulate(120).value) < 1e-10);
const state = simulate(60);
const before = state.value;
stepSpring(state, -1, 1 / 120);
assert.ok(Math.abs(state.value - before) < .03, 'Retargeting must not jump');
for (let i = 0; i < 300; i++) stepSpring(state, -1, 1 / 120);
assert.ok(Math.abs(state.value + 1) < 1e-9, 'Reversed spring must settle');
const moving = { value: .4, velocity: 2 };
stepSpring(moving, 1, 0);
assert.equal(moving.value, .4);
assert.equal(moving.velocity, 2);
console.log('PASS: spring timing, continuous retargeting, settle, and velocity retention.');
