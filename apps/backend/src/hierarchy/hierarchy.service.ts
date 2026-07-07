import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class HierarchyService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Fetches the entire building hierarchy recursively for the VS Code style explorer.
   * Optimized to pull related records efficiently.
   */
  async getFullHierarchy(organizationId: string) {
    return this.prisma.portfolio.findMany({
      where: { organizationId, deletedAt: null },
      include: {
        campuses: {
          where: { deletedAt: null },
          include: {
            buildings: {
              where: { deletedAt: null },
              include: {
                towers: {
                  where: { deletedAt: null },
                  include: {
                    blocks: {
                      where: { deletedAt: null },
                      include: {
                        floors: {
                          where: { deletedAt: null },
                          include: {
                            units: { where: { deletedAt: null } },
                            commonAreas: { where: { deletedAt: null } }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });
  }
}
