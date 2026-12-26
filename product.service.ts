import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ChangeStockDto, CreateProductDto, UpdateProductDto } from './product.dto';
import { Product } from './product.interface';

@Injectable()
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Smartfon X10', price: 3000000, category: 'phone', stock: 10 },
    { id: 2, name: 'Noutbuk Pro 15', price: 9500000, category: 'laptop', stock: 5 },
    { id: 3, name: 'Quloqchin Buds', price: 450000, category: 'accessory', stock: 20 },
  ];

  private nextId = 4;

  findAll(category?: string): Product[] {
    if (category) {
      return this.products.filter((p) => p.category === category);
    }
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException('Mahsulot topilmadi');
    }
    return product;
  }

  create(dto: CreateProductDto): Product {
    const newProduct: Product = {
      id: this.nextId++,
      name: dto.name,
      price: dto.price,
      category: dto.category,
      stock: 0,
    };
    this.products.push(newProduct);
    return newProduct;
  }

  update(id: number, dto: UpdateProductDto): Product {
    const product = this.findOne(id);
    if (dto.name !== undefined) product.name = dto.name;
    if (dto.price !== undefined) product.price = dto.price;
    if (dto.category !== undefined) product.category = dto.category;
    return product;
  }

  changeStock(id: number, dto: ChangeStockDto): Product {
    const product = this.findOne(id);
    const currentStock = product.stock ?? 0;
    const nextStock = currentStock + dto.amount;

    if (nextStock < 0) {
      throw new BadRequestException("Ombor qoldig'i 0 dan past bo'lishi mumkin emas");
    }

    product.stock = nextStock;
    return product;
  }

  remove(id: number): Product {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException('Mahsulot topilmadi');
    }
    const [deletedProduct] = this.products.splice(index, 1);
    return deletedProduct;
  }

  getSummary() {
    const count = this.products.length;
    const totalStock = this.products.reduce((sum, p) => sum + (p.stock ?? 0), 0);
    const totalPrice = this.products.reduce(
      (sum, p) => sum + p.price * (p.stock ?? 0),
      0,
    );

    return {
      count,
      totalStock,
      totalPrice,
    };
  }
}