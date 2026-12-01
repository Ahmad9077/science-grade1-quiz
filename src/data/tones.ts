import type { TopicId } from './catalog'

export type ToneId = TopicId | 'test'

// Each lesson keeps one colour everywhere it appears, after the chapter's world: the body's blue,
// a colour for each sense, the greens of fruit and vegetables for food, and for the mock test the
// orange of the book's activities.
export const TONES: Record<ToneId, { tone: string; tint: string; deep: string }> = {
  body: { tone: '#1f8ccf', tint: '#dcf0fb', deep: '#135f8e' },
  sight: { tone: '#6a55c9', tint: '#e8e3fa', deep: '#46368f' },
  hearing: { tone: '#d2557a', tint: '#fbe1e9', deep: '#93304f' },
  smell: { tone: '#c0792a', tint: '#f9ead7', deep: '#7f4c12' },
  touch: { tone: '#2a9d8f', tint: '#d9f2ef', deep: '#1b6b61' },
  taste: { tone: '#d1452f', tint: '#fbe0db', deep: '#8f2a1a' },
  eating: { tone: '#2f9a4f', tint: '#ddf3e2', deep: '#1d6b35' },
  edible: { tone: '#7a8b1f', tint: '#eef2d6', deep: '#515d10' },
  test: { tone: '#e9822a', tint: '#fdebd8', deep: '#a5520c' },
}

export function toneStyle(id: ToneId): Record<string, string> {
  const { tone, tint, deep } = TONES[id]
  return { '--tone': tone, '--tint': tint, '--deep': deep }
}
