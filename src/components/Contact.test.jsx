import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Contact from './Contact'

describe('Contact form', () => {
  it('shows a field-level error for every invalid required field', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(screen.getByText('Please enter your name.')).toBeInTheDocument()
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()
    expect(screen.getByText('Please write at least 10 characters.')).toBeInTheDocument()
    expect(document.getElementById('name')).toHaveFocus()
  })

  it('submits valid input and shows the success notice', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    })
    vi.stubGlobal('fetch', fetchMock)

    render(<Contact />)

    await user.type(screen.getByLabelText('Your name'), 'Jane Doe')
    await user.type(screen.getByLabelText('Your email'), 'jane@company.com')
    await user.type(screen.getByLabelText('Message'), 'We are hiring a support engineer.')
    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(await screen.findByText(/Message sent/i)).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('keeps the subject optional', async () => {
    const user = userEvent.setup()
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }),
    )

    render(<Contact />)
    await user.type(screen.getByLabelText('Your name'), 'Jane Doe')
    await user.type(screen.getByLabelText('Your email'), 'jane@company.com')
    await user.type(screen.getByLabelText('Message'), 'A message without a subject line.')
    await user.click(screen.getByRole('button', { name: /send message/i }))

    expect(await screen.findByText(/Message sent/i)).toBeInTheDocument()
    expect(screen.queryByText('Please enter your name.')).not.toBeInTheDocument()
  })
})
