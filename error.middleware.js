export function errorResponder(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status ?? err.statusCode;
  if (Number.isInteger(status) && status >= 400 && status < 500) {
    return res.status(status).json({ message: err.message });
  }

  const serverStatus = Number.isInteger(status) && status >= 500 && status < 600 ? status : 500;
  res.status(serverStatus).json({ message: 'Internal Server Error' });
}
