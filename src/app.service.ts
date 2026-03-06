import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World From NestJs!';
  }
  getInFo(): string {
    return 'Chikaunomal';
  }
}
