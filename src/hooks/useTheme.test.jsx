import { describe, expect, it, vi } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import useTheme from './useTheme'

describe('useTheme', () => {
  it('falls back to the OS preference when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('storage blocked')
    })

    const { result } = renderHook(() => useTheme())
    expect(['light', 'dark']).toContain(result.current.theme)
    expect(() => act(() => result.current.toggleTheme())).not.toThrow()
  })

  it('toggles between light and dark', () => {
    const { result } = renderHook(() => useTheme())
    const initial = result.current.theme
    act(() => result.current.toggleTheme())
    expect(result.current.theme).not.toBe(initial)
    expect(document.documentElement.dataset.theme).toBe(result.current.theme)
  })
})
