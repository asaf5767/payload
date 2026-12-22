import type { Payload } from 'payload'

import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { initPayloadInt } from '../__helpers/shared/initPayloadInt.js'
import { radioFieldsSlug } from './slugs.js'

const dirname = path.dirname(fileURLToPath(import.meta.url))
let payload: Payload

describe('Radio empty string validation', () => {
  beforeAll(async () => {
    ;({ payload } = await initPayloadInt(dirname))
  })

  afterAll(async () => {
    await payload.destroy()
  })

  it('should reject an empty string that is not a radio option', async () => {
    await expect(
      payload.create({
        collection: radioFieldsSlug,
        data: {
          // @ts-expect-error intentionally passes an empty string to test runtime validation
          radio: '',
        },
        overrideAccess: true,
      }),
    ).rejects.toThrow('The following field is invalid')

    const created = await payload.create({
      collection: radioFieldsSlug,
      data: {
        radio: 'two',
      },
      overrideAccess: true,
    })

    expect(created.radio).toBe('two')

    const cleared = await payload.update({
      id: created.id,
      collection: radioFieldsSlug,
      data: {
        radio: null,
      },
      overrideAccess: true,
    })

    expect(cleared.radio).toBeNull()

    await payload.delete({
      id: created.id,
      collection: radioFieldsSlug,
      overrideAccess: true,
    })
  })
})
