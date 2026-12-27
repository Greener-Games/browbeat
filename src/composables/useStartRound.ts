import { useRouter } from 'vue-router';
import { unlockAudio } from '@/services/audio.service';
import { enterStage, requestMotionAccess } from '@/services/motion.service';
import { useGameStore } from '@/stores/game.store';
import { useSettingsStore } from '@/stores/settings.store';

/** Starts a round. Must run from a tap: sound, motion and fullscreen all need one. */
export function useStartRound() {
  const router = useRouter();
  const game = useGameStore();
  const settings = useSettingsStore();

  return async function startRound(deckId: string): Promise<void> {
    game.chooseDeck(deckId);
    unlockAudio();
    // Asked first, because iPhones ignore the request once another prompt has used up the tap.
    if (settings.playStyle === 'forehead') {
      // Not awaited: some phones never report back, which left people stuck on the setup screen.
      if (await requestMotionAccess()) void enterStage();
      else settings.playStyle = 'hand';
    }
    await router.push({ name: 'play' });
  };
}
