import { Injectable } from '@nestjs/common';

type ResumeVersion = {
  id: string;
  name: string;
  focus: string;
  updatedAt: string;
  storageUrl: string;
};

@Injectable()
export class ResumesService {
  private readonly resumes: ResumeVersion[] = [
    {
      id: 'cv-001',
      name: 'Currículo Produto',
      focus: 'Discovery, roadmap e liderança de squads',
      updatedAt: '2024-11-27T18:00:00.000Z',
      storageUrl: 's3://prenta/cv/curriculo-produto-v4.pdf',
    },
    {
      id: 'cv-002',
      name: 'Currículo Dados',
      focus: 'KPIs, instrumentação de métricas e storytelling',
      updatedAt: '2024-11-22T14:10:00.000Z',
      storageUrl: 's3://prenta/cv/curriculo-dados-v2.pdf',
    },
  ];

  list() {
    return this.resumes;
  }
}
