// CloudFront Function "roganov-www-redirect" (viewer-request, cloudfront-js-2.0)
// on distribution E5720VQKHG550. This file is the source of truth: after a
// change, update the function from it and publish.

// Legacy URLs from the pre-Astro site that Google still has indexed.
// Targets must be percent-encoded (Location header is ASCII-only).
var LEGACY_REDIRECTS = {
  '/blog/fairytale-lie/': '/ru/blog/fairytale-lie/',
  '/blog/fairytale-lie': '/ru/blog/fairytale-lie/',
  '/ru/blog/tags/quality/': '/ru/blog/tags/%D0%BA%D0%B0%D1%87%D0%B5%D1%81%D1%82%D0%B2%D0%BE/',
  '/ru/blog/tags/quality': '/ru/blog/tags/%D0%BA%D0%B0%D1%87%D0%B5%D1%81%D1%82%D0%B2%D0%BE/'
};

function handler(event) {
  var request = event.request;
  var host = request.headers.host && request.headers.host.value;
  var uri = request.uri;

  var qs = '';
  var keys = Object.keys(request.querystring);
  if (keys.length > 0) {
    qs = '?' + keys.map(function (k) {
      var entry = request.querystring[k];
      return entry.multiValue
        ? entry.multiValue.map(function (m) { return k + '=' + m.value; }).join('&')
        : k + '=' + entry.value;
    }).join('&');
  }

  function redirect(to) {
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: {
        location: { value: to },
        'cache-control': { value: 'max-age=3600' }
      }
    };
  }

  // Canonical host: www -> apex
  if (host === 'www.roganov.me') {
    return redirect('https://roganov.me' + uri + qs);
  }

  if (LEGACY_REDIRECTS[uri]) {
    return redirect('https://roganov.me' + LEGACY_REDIRECTS[uri] + qs);
  }

  // Agent-discovery files (/.well-known/api-catalog has no extension) are
  // real objects, not pages: never add a slash to them.
  if (uri.startsWith('/.well-known/')) {
    return request;
  }

  // Markdown version: a request that asks for text/markdown gets the page's
  // index.md copy, written at build time by src/plugins/markdown-pages.mjs.
  // The rewrite happens before the cache lookup, so HTML and Markdown are
  // cached under different keys and never mix.
  var accept = request.headers.accept ? request.headers.accept.value : '';
  if (uri.endsWith('/') && accept.indexOf('text/markdown') !== -1) {
    request.uri = uri + 'index.md';
    return request;
  }

  // Add trailing slash to extensionless paths at the edge, so the S3 website
  // endpoint never issues its own redirect (which would expose the origin
  // hostname, since CloudFront can't forward the viewer Host header to it).
  if (!uri.endsWith('/') && uri.lastIndexOf('.') <= uri.lastIndexOf('/')) {
    return redirect('https://roganov.me' + uri + '/' + qs);
  }

  return request;
}
