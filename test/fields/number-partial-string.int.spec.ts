import { expect } from 'vitest'

import { test } from '../__helpers/int/vitest.js'
import { numberFieldsSlug } from './slugs.js'

test.suite('Number partial string validation', { config: './config.ts' }, () => {
  test('should reject a number string that is only partly numeric', async ({ payload }) => {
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
