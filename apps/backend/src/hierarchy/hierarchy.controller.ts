import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { HierarchyService } from './hierarchy.service';
import { PermissionsGuard } from '../auth/permissions.guard';
import { RequirePermissions } from '../auth/permissions.decorator';

@Controller('api/hierarchy')
@UseGuards(PermissionsGuard)
export class HierarchyController {
  constructor(private readonly hierarchyService: HierarchyService) {}

  @Get(':organizationId')
  @RequirePermissions('hierarchy:read')
  async getHierarchy(@Param('organizationId') orgId: string) {
    return this.hierarchyService.getFullHierarchy(orgId);
  }
}
