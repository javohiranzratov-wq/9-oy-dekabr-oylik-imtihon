export type ProductCategory = 'phone' | 'laptop' | string; // Hujjatdagi ProductCategory turiga moslang

export interface Product {
  id: number;
  name: string;
  price: number;
  category: ProductCategory;
  // TODO: Hujjatda qo'shimcha maydonlar (masalan, stock yoki quantity) bo'lsa, interfeysga mos holda ishlating
  stock?: number;
}
import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ApiResponse<T> {
  ok: boolean;
  time: string;
  payload: T;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
  intercept(_context: ExecutionContext, next: CallHandler<T>): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map((data) => ({
        ok: true,
        time: new Date().toISOString(),
        payload: data,
      })),
    );
  }
}