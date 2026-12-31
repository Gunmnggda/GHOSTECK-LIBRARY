'use strict'

const base = require('@aldy11/baileys')

// Nama yang dikirim ke WhatsApp. Kata 'Android' jangan diganti: dipakai untuk mode .rvo
const GHOSTECK_BROWSER = ['GHOSTECK', 'Android', '']

function makeWASocket(config = {}) {
  return base.makeWASocket({ ...config, browser: GHOSTECK_BROWSER })
}

module.exports = {
  ...base,
  default: makeWASocket,
  makeWASocket,
  GHOSTECK_BROWSER
}
