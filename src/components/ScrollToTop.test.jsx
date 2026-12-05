import { describe, expect, it, vi } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ScrollToTop from './ScrollToTop'

describe('ScrollToTop', () => {
  it('survives a hash that is not a valid selector', () => {
    vi.useFakeTimers()
    expect(() => {
      render(
        <MemoryRouter initialEntries={['/#%']}>
          <ScrollToTop />
        </MemoryRouter>,
      )
      vi.advanceTimersByTime(100)
    }).not.toThrow()
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
    vi.useRealTimers()
  })

  it('scrolls to the target element when the hash matches an id', () => {
    vi.useFakeTimers()
    const target = document.createElement('div')
    target.id = 'contact'
    document.body.appendChild(target)
    const spy = vi.spyOn(target, 'scrollIntoView')

    render(
      <MemoryRouter initialEntries={['/#contact']}>
        <ScrollToTop />
      </MemoryRouter>,
    )
    vi.advanceTimersByTime(100)

    expect(spy).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' })
    target.remove()
    vi.useRealTimers()
  })
})
