import { Injectable } from '@nestjs/common';

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  workModel: 'remoto' | 'hibrido' | 'presencial';
  salaryRange?: {
    min: number;
    max: number;
    currency: 'BRL';
  };
  url: string;
  source: 'linkedin' | 'gupy' | 'glassdoor' | 'greenhouse' | 'comunidade';
  saved?: boolean;
};

@Injectable()
export class JobsService {
  private readonly jobs: Job[] = [
    {
      id: 'job-001',
      title: 'Product Manager',
      company: 'Resultados Digitais',
      location: 'Florianópolis, SC',
      workModel: 'hibrido',
      salaryRange: { min: 10000, max: 13000, currency: 'BRL' },
      url: 'https://jobs.lever.co/rd-station/product-manager',
      source: 'linkedin',
      saved: true,
    },
    {
      id: 'job-002',
      title: 'Senior Product Operations',
      company: 'QuintoAndar',
      location: 'São Paulo, SP',
      workModel: 'remoto',
      url: 'https://www.linkedin.com/jobs/view/123456',
      source: 'linkedin',
      saved: false,
    },
    {
      id: 'job-003',
      title: 'Product Marketing Manager',
      company: 'Pipefy',
      location: 'Curitiba, PR',
      workModel: 'presencial',
      salaryRange: { min: 9000, max: 12000, currency: 'BRL' },
      url: 'https://jobs.gupy.io/pipefy/product-marketing',
      source: 'gupy',
      saved: true,
    },
  ];

  list() {
    return this.jobs;
  }

  saved() {
    return this.jobs.filter((job) => job.saved);
  }
}
