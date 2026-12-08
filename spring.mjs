// Exact critically damped spring: retargets without resetting position or velocity.
export function stepSpring(state, target, dt, frequency = 13) {
  const offset = state.value - target;
  const c = state.velocity + frequency * offset;
  const decay = Math.exp(-frequency * dt);
  state.value = target + (offset + c * dt) * decay;
  state.velocity = (state.velocity - frequency * c * dt) * decay;
  return state.value;
}
export function spring(value) { return { value, velocity: 0 }; }
