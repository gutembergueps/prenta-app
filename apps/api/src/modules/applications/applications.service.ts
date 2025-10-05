import { Injectable } from '@nestjs/common';

type ApplicationStatus = 'em_analise' | 'entrevista' | 'finalista' | 'reprovado';

type Application = {
  id: string;
  company: string;
  role: string;
  appliedAt: string;
  status: ApplicationStatus;
  channel: 'linkedin' | 'gupy' | 'glassdoor' | 'greenhouse' | 'manual';
  notes?: string;
  nextAction?: string;
};

@Injectable()
export class ApplicationsService {
  private readonly applications: Application[] = [
    {
      id: 'app-001',
      company: 'Nubank',
      role: 'Gerente de Produto',
      appliedAt: '2024-11-28T10:30:00.000Z',
      status: 'entrevista',
      channel: 'linkedin',
      nextAction: 'Entrevista técnica em 05/12',
    },
    {
      id: 'app-002',
      company: 'Hotmart',
      role: 'Product Operations',
      appliedAt: '2024-11-25T14:15:00.000Z',
      status: 'em_analise',
      channel: 'gupy',
      notes: 'Aguardando retorno do RH',
    },
    {
      id: 'app-003',
      company: 'Wildlife Studios',
      role: 'Product Manager',
      appliedAt: '2024-11-20T09:00:00.000Z',
      status: 'finalista',
      channel: 'manual',
      nextAction: 'Enviar case final até 03/12',
    },
  ];

  list() {
    return this.applications;
  }

  metrics() {
    return {
      total: this.applications.length,
      interviews: this.applications.filter((app) => app.status === 'entrevista').length,
      finalStages: this.applications.filter((app) => app.status === 'finalista').length,
      responseRate: 0.38,
    };
  }
}
