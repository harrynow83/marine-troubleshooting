const FRONTEND = 'http://localhost:3000'
const BACKEND = 'http://localhost:3001'

async function check(url, options) {
  try {
    const res = await fetch(url, options)
    return { ok: res.ok, status: res.status, text: await res.text() }
  } catch (e) {
    return { ok: false, status: 0, error: String(e) }
  }
}

async function main() {
  console.log('Verifying frontend and mock backend...')

  const fRoot = await check(FRONTEND)
  console.log(`Frontend root: ${fRoot.status} ${fRoot.ok ? 'OK' : 'FAIL'}`)

  const proxyStatus = await check(`${FRONTEND}/api/status`)
  console.log(`Frontend /api/status via proxy: ${proxyStatus.status} ${proxyStatus.ok ? 'OK' : 'FAIL'}`)

  const backendStatus = await check(`${BACKEND}/api/status`)
  console.log(`Backend /api/status: ${backendStatus.status} ${backendStatus.ok ? 'OK' : 'FAIL'}`)

  if (!fRoot.ok) {
    console.error('Frontend root failed:', fRoot.error || fRoot.text)
    process.exit(1)
  }

  if (!proxyStatus.ok) {
    console.error('Frontend proxy to API failed:', proxyStatus.error || proxyStatus.text)
    process.exit(1)
  }

  if (!backendStatus.ok) {
    console.error('Backend API failed:', backendStatus.error || backendStatus.text)
    process.exit(1)
  }

  // Quick content checks
  if (!fRoot.text.includes('<title>') && !fRoot.text.includes('MANTA Motion')) {
    console.warn('Frontend served content but expected title/text not found')
  }

  try {
    const p = JSON.parse(proxyStatus.text)
    if (typeof p.voltage === 'undefined') {
      console.error('Proxy status payload missing expected fields')
      process.exit(1)
    }
  } catch (e) {
    console.error('Invalid JSON from proxy status:', e)
    process.exit(1)
  }

  console.log('Local verification succeeded')
}

main().catch((e) => {
  console.error('Verification script error', e)
  process.exit(1)
})
