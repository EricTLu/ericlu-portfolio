import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from '../app/routes'
import { ThemeProvider } from '../app/theme/ThemeProvider'
import { projects } from '../content/projects'

function visit(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<ThemeProvider><RouterProvider router={router} /></ThemeProvider>)
  return router
}
describe('project routes', () => {
  it('lists the three résumé projects in order, transit dashboard first', () => {
    expect(projects.map(p => p.title)).toEqual(['Campus Transit Analytics Dashboard', 'The Drew Gallery', 'Run a Business'])
    visit('/projects')
    expect(screen.getAllByRole('tab').map(tab => tab.querySelector('.selector-title')?.textContent)).toEqual(projects.map(p => p.title))
  })
  it('opens a case study by keyboard and returns to the same project on Back', async () => {
    const router = visit('/projects')
    const link = screen.getByRole('link', { name: 'Explore Campus Transit Analytics Dashboard' })
    link.focus()
    await userEvent.setup().keyboard('{Enter}')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Campus Transit Analytics Dashboard')
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
    for (const heading of ['The problem', 'My role', 'What I did', 'Design decisions', 'Result', 'Tech', 'Links']) {
      expect(screen.getByRole('heading', { level: 2, name: heading })).toBeInTheDocument()
    }
    expect(screen.getByText(/3,611 GPS observations from 24 vehicles/)).toBeInTheDocument()
    expect(screen.getByText(/private coursework/)).toBeInTheDocument()
    expect(screen.queryByText(/hand-coded|built it alone/i)).not.toBeInTheDocument()
    await act(() => router.navigate(-1))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Projects')
  })
  it('selects projects with arrow keys and keeps the choice in the URL', async () => {
    const router = visit('/projects')
    screen.getByRole('tab', { name: 'Campus Transit Analytics Dashboard' }).focus()
    await userEvent.setup().keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'The Drew Gallery' })).toHaveFocus()
    expect(router.state.location.search).toContain('drawing-by-drew')
    expect(screen.getByRole('link', { name: 'Explore The Drew Gallery' })).toHaveAttribute('href', '/projects/drawing-by-drew')
  })
  it('credits Drew for the artwork and links the live site and code', () => {
    visit('/projects/drawing-by-drew')
    expect(screen.getAllByText('The artwork and photography are Drew’s. I designed and built the website.').length).toBeGreaterThan(0)
    const links = within(screen.getByRole('complementary', { name: 'Project details' }))
    expect(links.getByRole('link', { name: /Live site/ })).toHaveAttribute('href', 'https://drewdrawsofficial.github.io/The-Drew-Gallery/index.html')
    expect(links.getByRole('link', { name: /Code/ })).toHaveAttribute('href', 'https://github.com/drewdrawsofficial/The-Drew-Gallery')
  })
  it('leaves removed projects out', () => {
    visit('/')
    for (const name of [/Pokémon/, /Route/, /Waypoint/, /Cobblemon/, /JJ Neon/]) expect(screen.queryByText(name)).not.toBeInTheDocument()
  })
  it('handles unknown project slugs', () => {
    visit('/projects/monster-catching-rpg')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Page not found')
    expect(screen.getByRole('link', { name: 'Browse projects →' })).toHaveAttribute('href', '/projects')
  })
  it('links skills and projects on the homepage, by keyboard and by tap', async () => {
    visit('/')
    const user = userEvent.setup()
    const readout = document.querySelector('.skill-readout')!
    const d3 = screen.getByRole('button', { name: 'D3.js' })
    act(() => d3.focus())
    expect(readout).toHaveTextContent('D3.js: used in Campus Transit Analytics Dashboard.')
    const transit = document.querySelector('.skill-projects a[href="/projects/campus-transit-dashboard"]')!
    expect(transit).toHaveClass('is-on')
    expect(document.querySelector('.skill-projects a[href="/projects/run-a-business"]')).not.toHaveClass('is-on')
    await user.click(screen.getByRole('button', { name: 'JavaScript' }))
    expect(screen.getByRole('button', { name: 'JavaScript' })).toHaveAttribute('aria-pressed', 'true')
    expect(readout).toHaveTextContent('JavaScript: used in Campus Transit Analytics Dashboard and The Drew Gallery.')
    expect(screen.queryByRole('button', { name: 'Java' })).toBeNull()
    expect(screen.getByRole('link', { name: /capstone: Campus Transit Analytics Dashboard/ })).toHaveAttribute('href', '/projects/campus-transit-dashboard')
  })
  it('lets visitors jump to any project on the homepage explorer, by click or arrow keys', async () => {
    visit('/')
    const user = userEvent.setup()
    const list = screen.getByRole('tablist', { name: 'Projects' })
    const tabs = within(list).getAllByRole('tab')
    expect(tabs).toHaveLength(projects.length)
    const panel = () => screen.getByRole('tabpanel')
    expect(within(panel()).getByRole('heading', { level: 3 })).toHaveTextContent(projects[0].title)
    // Jump straight to the last project without passing through the others.
    await user.click(tabs[2])
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true')
    expect(within(panel()).getByRole('heading', { level: 3 })).toHaveTextContent(projects[2].title)
    expect(within(panel()).getByText(projects[2].problem)).toBeInTheDocument()
    expect(within(panel()).getByRole('link', { name: /Read the case study/ })).toHaveAttribute('href', `/projects/${projects[2].slug}`)
    // Flip through that project's screens.
    const screens = within(panel()).getAllByRole('button', { name: /^Screen \d of/ })
    await user.click(screens[1])
    expect(screens[1]).toHaveAttribute('aria-pressed', 'true')
    // Arrow keys move between projects.
    act(() => tabs[2].focus())
    await user.keyboard('{ArrowUp}')
    expect(tabs[1]).toHaveFocus()
    expect(within(panel()).getByRole('heading', { level: 3 })).toHaveTextContent(projects[1].title)
  })
})
