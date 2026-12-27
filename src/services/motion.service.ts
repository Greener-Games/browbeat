import { logger } from '@/utils/logger';

interface PermissionedOrientationEvent {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

/** Asks for the motion sensor. iPhones only show the prompt during a tap, so call this from one. */
export async function requestMotionAccess(): Promise<boolean> {
  if (!('DeviceOrientationEvent' in window)) return false;
  const { requestPermission } = DeviceOrientationEvent as unknown as PermissionedOrientationEvent;
  if (!requestPermission) return true;
  try {
    return (await requestPermission.call(DeviceOrientationEvent)) === 'granted';
  } catch (error) {
    logger.warn('Motion access was refused.', error);
    return false;
  }
}

interface LockableOrientation {
  lock?: (orientation: 'landscape') => Promise<void>;
}

/** Fills the screen where allowed. Needs a tap, and turning the screen later depends on it. */
export async function enterStage(): Promise<void> {
  try {
    await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
  } catch (error) {
    logger.debug('Fullscreen unavailable.', error);
  }
}

/** Turns the screen to landscape and holds it there. iPhones refuse; the stage copes. */
export async function lockLandscape(): Promise<void> {
  try {
    await (screen.orientation as LockableOrientation).lock?.('landscape');
  } catch (error) {
    logger.debug('Landscape lock unavailable.', error);
  }
}

/** Lets the screen turn back upright, so the buttons are easy to read and press. */
export function releaseLandscape(): void {
  try {
    screen.orientation?.unlock();
  } catch (error) {
    logger.debug('Could not release the landscape lock.', error);
  }
}

/** Gives the screen back after a round. */
export async function leaveStage(): Promise<void> {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
  } catch (error) {
    logger.debug('Could not leave fullscreen.', error);
  }
}

/** Buzzes the phone. The guesser can't see the screen, so this is how they feel a tilt land. */
export function buzz(pattern: number | number[]): void {
  if ('vibrate' in navigator) navigator.vibrate(pattern);
}
