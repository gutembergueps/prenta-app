import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getStatus() {
    return {
      name: 'Prenta API',
      status: 'ok',
      timestamp: new Date().toISOString(),
      services: ['users', 'applications', 'resumes', 'jobs', 'payments'],
    };
  }
}
