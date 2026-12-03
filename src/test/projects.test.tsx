import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from '../app/routes'
import { ThemeProvider } from '../app/theme/ThemeProvider'

function visit(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<ThemeProvider><RouterProvider router={router} /></ThemeProvider>)
  return router
}
describe('project routes', () => {
  it('opens a case study with keyboard navigation and restores the gallery on Back', async () => {
    const router = visit('/projects')
    const link = screen.getByRole('link', { name: 'Explore The Drew Gallery' })
    link.focus()
    await userEvent.setup().keyboard('{Enter}')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('The Drew Gallery')
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
    expect(screen.getByRole('link', { name: 'Visit live website ↗' })).toHaveAttribute('href', 'https://drewdrawsofficial.github.io/The-Drew-Gallery/index.html')
    expect(screen.getByText(/Eric’s responsibilities/)).toBeInTheDocument()
    await act(() => router.navigate(-1))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Projects')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
  it('selects projects with arrow keys and keeps selection in the URL', async () => {
    const router = visit('/projects')
    const first = screen.getByRole('tab', { name: 'The Drew Gallery' })
    first.focus()
    await userEvent.setup().keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Pokémon Platinum — C Programming Study' })).toHaveFocus()
    expect(screen.getByRole('tab', { name: 'Pokémon Platinum — C Programming Study' })).toHaveAttribute('aria-selected', 'true')
    expect(router.state.location.search).toContain('monster-catching-rpg')
    expect(await screen.findByRole('link', { name: 'Explore Pokémon Platinum — C Programming Study' })).toHaveAttribute('href', '/projects/monster-catching-rpg')
  })
  it('loads the concept directly without implying a playable game', () => {
    visit('/projects/monster-catching-rpg')
    expect(screen.getByText('Concept stage')).toBeInTheDocument()
    expect(screen.getByText('C (planned)')).toBeInTheDocument()
    expect(screen.getByText('No playable build or screenshots exist for this concept yet.')).toBeInTheDocument()
  })
  it('handles unknown project slugs', () => {
    visit('/projects/missing')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Page not found')
    expect(screen.getByRole('link', { name: 'Browse projects →' })).toHaveAttribute('href', '/projects')
  })
})
