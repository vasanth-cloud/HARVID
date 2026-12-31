// Address of the assistant server. Empty means the same address as the website (local development).
export const assistantUrl = (import.meta.env.VITE_ASSISTANT_URL || '').trim().replace(/\/+$/, '');
