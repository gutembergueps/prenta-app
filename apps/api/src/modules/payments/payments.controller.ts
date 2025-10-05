import { Controller, Get } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get('plans')
  listPlans() {
    return this.paymentsService.listPlans();
  }

  @Get('subscription')
  getSubscription() {
    return this.paymentsService.getSubscription();
  }
}
