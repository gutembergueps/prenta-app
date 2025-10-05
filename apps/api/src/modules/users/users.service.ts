import { Injectable } from '@nestjs/common';

type SalaryExpectations = {
  minimum: number;
  ideal: number;
  maximum: number;
  currency: 'BRL';
};

type JobExpectation = {
  title: string;
  seniority: 'estagio' | 'junior' | 'pleno' | 'senior' | 'executivo';
  salaryExpectation?: SalaryExpectations;
};

type UserProfile = {
  name: string;
  email: string;
  currentStatus: 'desempregado' | 'empregado' | 'subutilizado' | 'transicao';
  desiredRoles: JobExpectation[];
  salaryRange: SalaryExpectations;
  desiredBenefits: string[];
  workPreferences: Array<'remoto' | 'hibrido' | 'presencial'>;
  location: {
    city: string;
    state: string;
    country: string;
  };
};

@Injectable()
export class UsersService {
  private readonly profile: UserProfile = {
    name: 'Ana Ribeiro',
    email: 'ana.ribeiro@prenta.com',
    currentStatus: 'empregado',
    desiredRoles: [
      {
        title: 'Gerente de Produto',
        seniority: 'pleno',
        salaryExpectation: {
          minimum: 9000,
          ideal: 11000,
          maximum: 14000,
          currency: 'BRL',
        },
      },
      {
        title: 'Product Operations',
        seniority: 'senior',
      },
    ],
    salaryRange: {
      minimum: 9000,
      ideal: 11000,
      maximum: 14000,
      currency: 'BRL',
    },
    desiredBenefits: ['Plano de saúde completo', 'Auxílio home office', 'PLR'],
    workPreferences: ['remoto', 'hibrido'],
    location: {
      city: 'São Paulo',
      state: 'SP',
      country: 'Brasil',
    },
  };

  getProfile() {
    return this.profile;
  }
}
