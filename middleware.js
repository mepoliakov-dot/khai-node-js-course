export function logRequest(req, res, next) {
  res.once('finish', () => {
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode}`);
  });
  next();
}

export function blockSpecialBrand(req, res, next) {
  if (req.params.brand !== 'Brand C') {
    return next();
  }
  res.status(403).type('text/plain').end('Unavailable Brand');
}
