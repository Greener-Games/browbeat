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

/** Fills the screen and holds it in landscape where allowed. iPhones refuse; the stage copes. */
export async function enterStage(): Promise<void> {
  try {
    await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
    await (screen.orientation as LockableOrientation).lock?.('landscape');
  } catch (error) {
    logger.debug('Fullscreen or landscape lock unavailable.', error);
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
