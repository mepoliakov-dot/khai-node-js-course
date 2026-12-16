import express from 'express';

const catalog = [
  { id: 1, name: 'Product 1', brand: 'Brand A' },
  { id: 2, name: 'Product 2', brand: 'Brand B' },
  { id: 3, name: 'Product 3', brand: 'Brand A' },
];

const byBrand = Map.groupBy(catalog, product => product.brand);
const api = express();

api.get('/', (req, res) => {
  res.type('text/plain').end('response for GET request');
});

api.get('/products/:brand', (req, res) => {
  res.json(byBrand.get(req.params.brand) ?? []);
});

api.listen(3000, '127.0.0.1', () => {
  console.log('Catalog available at http://localhost:3000/products/Brand%20A');
});
