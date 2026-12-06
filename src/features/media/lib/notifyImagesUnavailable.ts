import i18n from '@/lib/i18n';
import { useToastStore } from '@shared/store/useToastStore';

const TOAST_COOLDOWN_MS = 30_000;

let lastToastAt = 0;

/**
 * Notifies that images are unavailable. The cooldown groups a burst of
 * failed image requests (many avatars on screen) into a single toast.
 */
export function notifyImagesUnavailable() {
    const now = Date.now();

    if (now - lastToastAt < TOAST_COOLDOWN_MS) return;

    lastToastAt = now;

    useToastStore.getState().addToast({
        type: 'danger',
        message: i18n.t('media:toast.imagesUnavailable')
    });
}
