import type { Payload } from 'payload'

import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { initPayloadInt } from '../__helpers/shared/initPayloadInt.js'
import { numberFieldsSlug } from './slugs.js'

const dirname = path.dirname(fileURLToPath(import.meta.url))
let payload: Payload

describe('Number partial string validation', () => {
  beforeAll(async () => {
    ;({ payload } = await initPayloadInt(dirname))
  })

  afterAll(async () => {
    await payload.destroy()
  })

  it('should reject a number string that is only partly numeric', async () => {
    await expect(
      payload.create({
        collection: numberFieldsSlug,
        data: {
          // @ts-expect-error intentionally passes a partly numeric string to test runtime validation
          number: '12abc',
        },
        overrideAccess: true,
      }),
    ).rejects.toThrow('The following field is invalid')

    const created = await payload.create({
      collection: numberFieldsSlug,
      data: {
        // @ts-expect-error numeric strings are accepted and stored as numbers
        number: '12.5',
      },
      overrideAccess: true,
    })

    expect(created.number).toBe(12.5)

    await payload.delete({
      id: created.id,
      collection: numberFieldsSlug,
      overrideAccess: true,
    })
  })
})
