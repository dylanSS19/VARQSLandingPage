import { describe, expect, it } from 'vitest'
import { PROJECTS } from '../projects'

describe('PROJECTS', () => {
  it('mantiene el orden esperado de los 7 proyectos', () => {
    expect(PROJECTS.map((project) => project.id)).toEqual([
      'casa-uvita',
      'casah',
      'casa-eter',
      'luz-de-luna',
      'terraza',
      'casa-pacifico',
      'oasis-sereno',
    ])
  })

  it('contiene IDs únicos, dimensiones válidas y textos alt en cada proyecto y galería', () => {
    const projectIds = new Set()

    for (const project of PROJECTS) {
      expect(projectIds.has(project.id)).toBe(false)
      projectIds.add(project.id)

      expect(project.title.trim().length).toBeGreaterThan(0)
      expect(project.image.width).toBeGreaterThan(0)
      expect(project.image.height).toBeGreaterThan(0)
      expect(project.image.alt.trim().length).toBeGreaterThan(0)
      expect(project.gallery.length).toBeGreaterThan(0)

      const galleryIds = new Set()
      for (const item of project.gallery) {
        expect(galleryIds.has(item.id)).toBe(false)
        galleryIds.add(item.id)
        expect(item.src).toBeTruthy()
        expect(item.width).toBeGreaterThan(0)
        expect(item.height).toBeGreaterThan(0)
        expect(item.alt.trim().length).toBeGreaterThan(0)

        if (project.gallery.length > 1) {
          expect(item.thumb).toBeTruthy()
        }
      }
    }
  })
})
