import helmet from 'helmet'

export default helmet({
  contentSecurityPolicy: false, // Disable CSP as it's unnecessary for APIs.
  crossOriginEmbedderPolicy: false, // Secure embedding of cross-origin resources.
  crossOriginOpenerPolicy: { policy: 'same-origin' }, // Mitigate cross-origin attacks.
  crossOriginResourcePolicy: { policy: 'same-origin' }, // Restrict cross-origin resource usage.
  dnsPrefetchControl: { allow: false }, // Prevent DNS prefetching for privacy.
  expectCt: { maxAge: 86400, enforce: true }, // Enforce Certificate Transparency.
  frameguard: { action: 'deny' }, // Prevent framing to protect against clickjacking.
  hidePoweredBy: true, // Hide the "X-Powered-By" header.
  hsts: { maxAge: 31536000, includeSubDomains: true, preload: true }, // Enforce HTTPS.
  ieNoOpen: true, // Prevent IE from downloading files in an unsafe manner.
  noSniff: true, // Prevent MIME-type sniffing.
  referrerPolicy: { policy: 'no-referrer' } // APIs typically don't need referrer information.
})
