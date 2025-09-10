export const STORAGE_KEYS = {
  STEPPER_STATE: 'dp-stepper-state-v1',
} as const;

export const NATIONAL_ID_IMAGE_CONSTRAINTS = {
  MAX_SIZE_BYTES: 2 * 1024 * 1024, // 2MB
  ALLOWED_MIME_TYPES: ['image/jpeg', 'image/png', 'image/webp'] as const,
  MIN_WIDTH: 800,
  MIN_HEIGHT: 500,
} as const;
