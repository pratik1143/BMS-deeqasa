import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AssetsService {
  constructor(private prisma: PrismaService) {}

  async findAll(skip: number = 0, take: number = 50) {
    return this.prisma.asset.findMany({
      skip,
      take,
      include: {
        category: true,
        vendor: true,
        building: true,
        tower: true,
        floor: true,
        unit: true,
        commonArea: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.asset.findUnique({
      where: { id },
      include: {
        category: true,
        vendor: true,
        documents: true,
        history: true,
        building: true,
        tower: true,
        floor: true,
        unit: true,
        commonArea: true,
        upstreamAssets: {
          include: { upstreamAsset: true }
        },
        downstreamAssets: {
          include: { downstreamAsset: true }
        }
      },
    });
  }

  async create(data: any) {
    return this.prisma.asset.create({
      data,
    });
  }

  async update(id: string, data: any) {
    return this.prisma.asset.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    return this.prisma.asset.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
