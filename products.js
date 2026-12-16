const brandCodes = ['A', 'B', 'C', 'A', 'B', 'A', 'C', 'B', 'A', 'A', 'C', 'A'];

export const catalog = brandCodes.map((code, index) => {
  const id = index + 1;
  return { id, name: `Product ${id}`, brand: `Brand ${code}` };
});

export const byBrand = Map.groupBy(catalog, product => product.brand);
export const byId = new Map(catalog.map(product => [String(product.id), product]));
