/**
 * Turns phone orientation into game input. Works from where gravity points rather than raw angles,
 * because beta and gamma jump about when a phone is held sideways and upright, which is exactly how
 * this game is held.
 */

const DEGREES = 180 / Math.PI;

/** Tilt past this to answer. */
export const TRIGGER_DEGREES = 40;
/** Come back inside this before the next answer counts, so one nod never scores twice. */
export const LEVEL_DEGREES = 22;

/** The world's "up", measured along the phone's own right (x), top (y) and screen (z) axes. */
export interface UpVector {
  x: number;
  y: number;
  z: number;
}

export type TiltDirection = 'down' | 'up';

/** Finds "up" from a deviceorientation event's beta and gamma. Same sign on iOS and Android. */
export function toUpVector(beta: number, gamma: number): UpVector {
  const b = beta / DEGREES;
  const g = gamma / DEGREES;
  return {
    x: -Math.cos(b) * Math.sin(g),
    y: Math.sin(b),
    z: Math.cos(b) * Math.cos(g),
  };
}

/** How far the screen points above the horizon: 90 faces the ceiling, -90 faces the floor. */
export function screenElevation(up: UpVector): number {
  return Math.asin(Math.min(1, Math.max(-1, up.z))) * DEGREES;
}

/** True when the long edge is level, so nobody starts a round by reading the phone in portrait. */
export function isSideways(up: UpVector, isNaturallyLandscape = false): boolean {
  const [short, long] = isNaturallyLandscape ? [up.y, up.x] : [up.x, up.y];
  return Math.abs(short) > Math.abs(long);
}

/** Reports each tilt once, then waits for the phone to come level again. */
export function createTiltGate() {
  let isArmed = false;

  return {
    get isLevel(): boolean {
      return isArmed;
    },
    read(elevation: number): TiltDirection | null {
      if (!isArmed) {
        isArmed = Math.abs(elevation) < LEVEL_DEGREES;
        return null;
      }
      if (Math.abs(elevation) < TRIGGER_DEGREES) return null;
      isArmed = false;
      return elevation < 0 ? 'down' : 'up';
    },
  };
}
