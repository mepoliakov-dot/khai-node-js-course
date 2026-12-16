import express from 'express';
import routes from './product.routes.js';
import { logRequest } from './middleware.js';
import { errorResponder } from './error.middleware.js';

const api = express();
api.use(logRequest);
api.get('/', (req, res) => res.type('text/plain').end('response for GET request'));
api.use(routes);
api.use(errorResponder);

api.listen(3000, '127.0.0.1', () => {
  console.log('Products API ready on port 3000');
});
