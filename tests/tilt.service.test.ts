import { describe, expect, it } from 'vitest';
import { createTiltGate, isSideways, screenElevation, toUpVector } from '@/services/tilt.service';

describe('orientation maths', () => {
  it('reads face up, face down and upright', () => {
    expect(screenElevation(toUpVector(0, 0))).toBeCloseTo(90);
    expect(screenElevation(toUpVector(180, 0))).toBeCloseTo(-90);
    expect(screenElevation(toUpVector(90, 0))).toBeCloseTo(0);
  });

  it('reads the same pose from both ways a sideways phone can report it', () => {
    // Upright and sideways is the point where gamma flips sign and beta jumps by 180.
    expect(screenElevation(toUpVector(0, -80))).toBeCloseTo(10);
    expect(screenElevation(toUpVector(180, 80))).toBeCloseTo(-10);
    expect(toUpVector(0, -80).x).toBeCloseTo(toUpVector(180, 80).x);
  });

  it('knows which way round the phone is', () => {
    expect(isSideways(toUpVector(0, 90))).toBe(true);
    expect(isSideways(toUpVector(90, 0))).toBe(false);
    expect(isSideways(toUpVector(90, 0), true)).toBe(true);
    expect(toUpVector(0, -90).x).toBeCloseTo(1);
    expect(toUpVector(0, 90).x).toBeCloseTo(-1);
  });
});

describe('createTiltGate', () => {
  it('ignores tilts until the phone has been level', () => {
    const gate = createTiltGate();
    expect(gate.read(70)).toBeNull();
    expect(gate.isLevel).toBe(false);
    expect(gate.read(5)).toBeNull();
    expect(gate.isLevel).toBe(true);
  });

  it('reports each tilt once, however long it is held', () => {
    const gate = createTiltGate();
    const readings = [0, -20, -45, -60, -45, -30, 0, 30, 50, 60].map((e) => gate.read(e));
    expect(readings.filter(Boolean)).toEqual(['down', 'up']);
  });
});
