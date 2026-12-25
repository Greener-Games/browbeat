import { onBeforeUnmount, onMounted, ref } from 'vue';
import {
  createTiltGate,
  isSideways,
  LEVEL_DEGREES,
  screenElevation,
  toUpVector,
  type TiltDirection,
} from '@/services/tilt.service';

/** Which way to turn the picture when the browser stays in portrait but the phone is sideways. */
export type StageTurn = 'clockwise' | 'anticlockwise';

const SIDE_THRESHOLD = 0.5;

/** Phones are naturally portrait, some tablets aren't, and the sensor axes follow the device. */
function isNaturallyLandscape(): boolean {
  const isLandscape = window.matchMedia('(orientation: landscape)').matches;
  const isRotated = (screen.orientation?.angle ?? 0) % 180 !== 0;
  return isLandscape !== isRotated;
}

/** Watches the motion sensor and reports each deliberate tilt. */
export function useTilt(onTilt: (direction: TiltDirection) => void) {
  const hasSensor = ref(false);
  const inPosition = ref(false);
  const isLevel = ref(false);
  const stageTurn = ref<StageTurn>('clockwise');
  const gate = createTiltGate();

  function onOrientation(event: DeviceOrientationEvent): void {
    // Laptops fire a single event full of nulls.
    if (event.beta === null || event.gamma === null) return;
    hasSensor.value = true;
    const up = toUpVector(event.beta, event.gamma);
    const elevation = screenElevation(up);
    if (Math.abs(up.x) > SIDE_THRESHOLD) {
      stageTurn.value = up.x > 0 ? 'clockwise' : 'anticlockwise';
    }
    inPosition.value =
      Math.abs(elevation) < LEVEL_DEGREES && isSideways(up, isNaturallyLandscape());
    const tilt = gate.read(elevation);
    isLevel.value = gate.isLevel;
    if (tilt) onTilt(tilt);
  }

  onMounted(() => window.addEventListener('deviceorientation', onOrientation));
  onBeforeUnmount(() => window.removeEventListener('deviceorientation', onOrientation));

  return { hasSensor, inPosition, isLevel, stageTurn };
}
