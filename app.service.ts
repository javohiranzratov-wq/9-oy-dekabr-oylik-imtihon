import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getInfo() {
    return {
      project: 'Product Management API',
      variant: 4,
      student: 'Ism Familiya', // O'z ism-familiyangizni yozing
    };
  }
}