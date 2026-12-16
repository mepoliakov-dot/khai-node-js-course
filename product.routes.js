import { Router } from 'express';
import { catalog, byBrand, byId } from './products.js';
import { blockSpecialBrand } from './middleware.js';

const routes = Router();

routes.get('/products', (req, res) => res.json(catalog));

routes.get('/products/id/:id', (req, res) => {
  const item = byId.get(req.params.id);
  if (!item) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(item);
});

routes.get('/products/:brand', blockSpecialBrand, (req, res) => {
  res.json(byBrand.get(req.params.brand) ?? []);
});

routes.get('/productswitherror', (req, res, next) => {
  const failure = new Error('processing error');
  failure.status = 400;
  next(failure);
});

export default routes;
