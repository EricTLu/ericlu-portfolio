/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { projects } from '../content/projects'

describe('security boundaries', () => {
  it('allows only HTTPS public project links and local image assets', () => {
    for (const project of projects) {
      for (const link of project.links) expect(new URL(link.href).protocol).toBe('https:')
      for (const shot of [...project.gallery, ...(project.cover ? [project.cover] : [])]) {
        expect(shot.src).toMatch(/^\/[a-zA-Z0-9/_-]+\.(jpg|png|webp)$/)
        expect(shot.alt.trim().length).toBeGreaterThan(0)
      }
    }
  })
  it('pins workflow actions and avoids persisted checkout credentials', () => {
    const workflow = readFileSync('.github/workflows/pages.yml', 'utf8')
    expect([...workflow.matchAll(/uses: ([^\s]+)/g)].every(m => /@[a-f0-9]{40}$/.test(m[1]))).toBe(true)
    expect(workflow).toContain('persist-credentials: false')
    expect(workflow).toContain('timeout-minutes: 15')
    expect(workflow).not.toContain('pull_request_target')
  })
})
