import { SetMetadata } from '@nestjs/common';
import { ROLES_KEY } from './permissions.guard';

export const RequirePermissions = (...permissions: string[]) => SetMetadata(ROLES_KEY, permissions);
