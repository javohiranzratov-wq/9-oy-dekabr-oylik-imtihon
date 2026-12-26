"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
const common_1 = require("@nestjs/common");
let ProductService = class ProductService {
    constructor() {
        this.products = [
            { id: 1, name: 'Smartfon X10', price: 3000000, category: 'phone', stock: 10 },
            { id: 2, name: 'Noutbuk Pro 15', price: 9500000, category: 'laptop', stock: 5 },
            { id: 3, name: 'Quloqchin Buds', price: 450000, category: 'accessory', stock: 20 },
        ];
        this.nextId = 4;
    }
    findAll(category) {
        if (category) {
            return this.products.filter((p) => p.category === category);
        }
        return this.products;
    }
    findOne(id) {
        const product = this.products.find((p) => p.id === id);
        if (!product) {
            throw new common_1.NotFoundException('Mahsulot topilmadi');
        }
        return product;
    }
    create(dto) {
        const newProduct = {
            id: this.nextId++,
            name: dto.name,
            price: dto.price,
            category: dto.category,
            stock: 0,
        };
        this.products.push(newProduct);
        return newProduct;
    }
    update(id, dto) {
        const product = this.findOne(id);
        if (dto.name !== undefined)
            product.name = dto.name;
        if (dto.price !== undefined)
            product.price = dto.price;
        if (dto.category !== undefined)
            product.category = dto.category;
        return product;
    }
    changeStock(id, dto) {
        const product = this.findOne(id);
        const currentStock = product.stock ?? 0;
        const nextStock = currentStock + dto.amount;
        if (nextStock < 0) {
            throw new common_1.BadRequestException("Ombor qoldig'i 0 dan past bo'lishi mumkin emas");
        }
        product.stock = nextStock;
        return product;
    }
    remove(id) {
        const index = this.products.findIndex((p) => p.id === id);
        if (index === -1) {
            throw new common_1.NotFoundException('Mahsulot topilmadi');
        }
        const [deletedProduct] = this.products.splice(index, 1);
        return deletedProduct;
    }
    getSummary() {
        const count = this.products.length;
        const totalStock = this.products.reduce((sum, p) => sum + (p.stock ?? 0), 0);
        const totalPrice = this.products.reduce((sum, p) => sum + p.price * (p.stock ?? 0), 0);
        return {
            count,
            totalStock,
            totalPrice,
        };
    }
};
exports.ProductService = ProductService;
exports.ProductService = ProductService = __decorate([
    (0, common_1.Injectable)()
], ProductService);
