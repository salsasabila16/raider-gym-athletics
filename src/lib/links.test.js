import assert from 'node:assert/strict'
import { test } from 'node:test'

import { mailtoHref, telHref, whatsappHref } from './links.js'

test('telHref keeps only dialable characters', () => {
  assert.equal(telHref('(0264) 000-000'), 'tel:0264000000')
  assert.equal(telHref('+62 812-0000-0000'), 'tel:+6281200000000')
})

test('mailtoHref builds a mailto URI', () => {
  assert.equal(mailtoHref('hello@raidergym.id'), 'mailto:hello@raidergym.id')
})

test('whatsappHref builds a wa.me link', () => {
  assert.equal(whatsappHref('6281200000000'), 'https://wa.me/6281200000000')
})
