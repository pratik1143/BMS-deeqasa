import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { HierarchyModule } from './hierarchy/hierarchy.module';
import { AssetsModule } from './assets/assets.module';
import { CategoriesModule } from './categories/categories.module';
import { VendorsModule } from './vendors/vendors.module';
import { WorkOrdersModule } from './work-orders/work-orders.module';
import { MaintenancePlansModule } from './maintenance-plans/maintenance-plans.module';
import { ContractsModule } from './contracts/contracts.module';

@Module({
  imports: [PrismaModule, HierarchyModule, AssetsModule, CategoriesModule, VendorsModule, WorkOrdersModule, MaintenancePlansModule, ContractsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
