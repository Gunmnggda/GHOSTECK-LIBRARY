# Ghosteck

Pustaka bot WhatsApp, dibuat di atas [@aldy11/baileys](https://www.npmjs.com/package/@aldy11/baileys) (kredit untuk pembuatnya dan tim Baileys).
Bukan produk resmi WhatsApp; nomor yang dipakai berisiko diblokir.
Perangkat tertaut akan memakai nama `GHOSTECK`.

## Pasang

Ganti USERNAME dengan akun GitHub pemilik pustaka:

    npm install https://github.com/Gunmnggda/GHOSTECK-LIBRARY/archive/refs/heads/main.tar.gz
Butuh Node.js 20 ke atas.

## Contoh bot (simpan sebagai bot.js, jalankan: node bot.js 628xxxxxxxxxx)

```js
const { makeWASocket, useMultiFileAuthState, DisconnectReason } = require('ghosteck')

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('session')
  const sock = makeWASocket({ auth: state })
  sock.ev.on('creds.update', saveCreds)

  let asked = false
  sock.ev.on('connection.update', async ({ connection, lastDisconnect, qr }) => {
    if (qr && !asked && process.argv[2]) {
      asked = true
      console.log('Kode pairing:', await sock.requestPairingCode(process.argv[2]))
    }
    if (connection === 'open') console.log('Tersambung')
    if (connection === 'close' && lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut) {
      setTimeout(start, 3000)
    }
  })

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    const m = messages[0]
    if (type !== 'notify' || !m.message || m.key.fromMe) return
    const text = m.message.conversation || m.message.extendedTextMessage?.text
    if (text === '.ping') await sock.sendMessage(m.key.remoteJid, { text: 'pong' })
  })
}

start()
```

Jangan pernah membagikan folder `session`.
