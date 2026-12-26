import { expect } from 'vitest'

import { test } from '../__helpers/int/vitest.js'
import { radioFieldsSlug } from './slugs.js'

test.suite('Radio empty string validation', { config: './config.ts' }, () => {
  test('should reject an empty string that is not a radio option', async ({ payload }) => {
    await expect(
      payload.create({
        collection: radioFieldsSlug,
        data: {
          radio: 'one',
          // @ts-expect-error intentionally passes an empty string to test runtime validation
          radioWithJsxLabelOption: '',
        },
        overrideAccess: true,
      }),
    ).rejects.toThrow('The following field is invalid')

    const created = await payload.create({
      collection: radioFieldsSlug,
      data: {
        radio: 'one',
        radioWithJsxLabelOption: 'two',
      },
      overrideAccess: true,
    })

    expect(created.radioWithJsxLabelOption).toBe('two')

    const cleared = await payload.update({
      id: created.id,
      collection: radioFieldsSlug,
      data: {
        radioWithJsxLabelOption: null,
      },
      overrideAccess: true,
    })

    expect(cleared.radioWithJsxLabelOption).toBeNull()

    await payload.delete({
      id: created.id,
      collection: radioFieldsSlug,
      overrideAccess: true,
    })
  })
})
