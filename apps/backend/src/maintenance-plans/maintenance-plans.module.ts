import { Module } from '@nestjs/common';
import { MaintenancePlansService } from './maintenance-plans.service';
import { MaintenancePlansController } from './maintenance-plans.controller';

@Module({
  providers: [MaintenancePlansService],
  controllers: [MaintenancePlansController]
})
export class MaintenancePlansModule {}
