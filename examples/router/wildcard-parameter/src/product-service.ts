import { DI } from '@aurelia/kernel';

export interface ProductDetail {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
}

const products: ProductDetail[] = [
  { id: 1, title: 'Desk lamp', description: 'A lamp with a warm light.', price: 35, image: '💡' },
  { id: 2, title: 'Notebook', description: 'A notebook with 96 blank pages.', price: 9, image: '📓' },
  { id: 3, title: 'Backpack', description: 'A backpack with a sleeve for a laptop.', price: 79, image: '🎒' },
];

const delay = () => new Promise(resolve => setTimeout(resolve, 300));

// Stands in for a server.
export class ProductService {
  async getAll(): Promise<ProductDetail[]> {
    await delay();
    return products;
  }

  async get(id: number): Promise<ProductDetail> {
    await delay();
    return products.find(product => product.id === id)!;
  }
}

export const IProductService = DI.createInterface<ProductService>('IProductService', x => x.singleton(ProductService));
