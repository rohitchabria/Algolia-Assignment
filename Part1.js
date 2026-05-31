require('dotenv').config();
const algoliasearch = require('algoliasearch');
const products = require('./data/products.json');

const updated = products.map((p) => {
  if (p.categories?.some((c) => c.includes('Cameras'))) {
    return { ...p, price: Math.floor(p.price * 0.8) };
  }
  return p;
});

const client = algoliasearch(process.env.ALGOLIA_APP_ID, process.env.ALGOLIA_API_KEY);
const index = client.initIndex(process.env.ALGOLIA_INDEX);

index.saveObjects(updated).then(() => console.log('Done'));