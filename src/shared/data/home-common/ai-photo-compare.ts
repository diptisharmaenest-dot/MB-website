import aiPhotoBefore from '@/assets/images/ai-photo-before.jpg'
import aiPhotoAfter from '@/assets/images/ai-photo-after.jpg'

/** Same paneer tikka shot: a dim, soft phone photo vs. the enhanced result (sharp, bright, true colour). */
export const AI_PHOTO_COMPARE = {
  original: aiPhotoBefore,
  enhanced: aiPhotoAfter,
  originalAlt: 'Paneer tikka in a dim, blurry phone photo',
  enhancedAlt: 'The same paneer tikka after AI enhancement: sharp, bright and colourful',
} as const
