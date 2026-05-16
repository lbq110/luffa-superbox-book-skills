// Vercel Edge Middleware · Basic Auth wall in front of the static picker.
//
// Reads AUTH_USER + AUTH_PASS from Vercel project env vars. NEVER hard-code
// credentials here — anyone who clones the repo would see them.
//
// Browsers reuse the Authorization header for iframe loads under the same
// origin, so the protection automatically extends to skills/*/example.html
// loaded inside index.html's iframe.

export const config = {
  // Protect every path. Add exceptions before the dot if you need any.
  matcher: '/((?!_next/static|favicon\\.ico).*)'
}

export default function middleware(request) {
  const auth = request.headers.get('authorization') || request.headers.get('Authorization')

  const user = process.env.AUTH_USER
  const pass = process.env.AUTH_PASS

  if (!user || !pass) {
    return new Response('AUTH_USER / AUTH_PASS env not set on Vercel project', {
      status: 500,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const expected = 'Basic ' + btoa(user + ':' + pass)
  if (auth !== expected) {
    return new Response('Authentication required', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="luffa-book-skills"',
        'content-type': 'text/plain; charset=utf-8'
      }
    })
  }
  // Authenticated — let the static asset request through.
}
