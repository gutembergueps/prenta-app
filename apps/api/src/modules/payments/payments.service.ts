import { Injectable } from '@nestjs/common';

type Plan = {
  id: 'free' | 'premium';
  name: string;
  price: number;
  currency: 'BRL';
  interval: 'monthly';
  features: string[];
};

type Subscription = {
  status: 'active' | 'trialing' | 'canceled';
  planId: Plan['id'];
  renewsAt: string;
  stripeCustomerId: string;
};

@Injectable()
export class PaymentsService {
  private readonly plans: Plan[] = [
    {
      id: 'free',
      name: 'Gratuito',
      price: 0,
      interval: 'monthly',
      currency: 'BRL',
      features: [
        'Candidaturas manuais ilimitadas',
        '1 currículo armazenado',
        'Alertas semanais de vagas',
      ],
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 79,
      interval: 'monthly',
      currency: 'BRL',
      features: [
        'Candidaturas automáticas ilimitadas',
        'Currículos otimizados por IA',
        'Alertas diários personalizados',
        'Kits de aplicação prontos',
      ],
    },
  ];

  private readonly subscription: Subscription = {
    status: 'active',
    planId: 'premium',
    renewsAt: '2025-01-05T12:00:00.000Z',
    stripeCustomerId: 'cus_prenta_demo',
  };

  listPlans() {
    return this.plans;
  }

  getSubscription() {
    return this.subscription;
  }
}
