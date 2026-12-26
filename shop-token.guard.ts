import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class ShopTokenGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<{
      headers: Record<string, string | string[] | undefined>;
    }>();

    const token = request.headers['x-shop-token'];
    return token === 'dokon-2026';
  }
}