import type { Prisma } from '@prisma/client';

// 🔥 Tipo alineado con Prisma (NO uses tu type manual)
export type ProjectType = Prisma.ProjectGetPayload<{}>;

export class ProjectRepository {
  // ✅ Lazy load de Prisma (evita errores en build)
  private async getPrisma() {
    const { prisma } = await import('@/lib/prisma');
    return prisma;
  }

  async create(data: any): Promise<ProjectType> {
    const prisma = await this.getPrisma();

    return prisma.project.create({
      data,
    });
  }

  async findAll(): Promise<ProjectType[]> {
    const prisma = await this.getPrisma();

    return prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string): Promise<ProjectType | null> {
    const prisma = await this.getPrisma();

    return prisma.project.findUnique({
      where: { id }, // ✅ FIX: NO Number(id)
    });
  }

  async update(id: string, data: any): Promise<ProjectType> {
    const prisma = await this.getPrisma();

    return prisma.project.update({
      where: { id }, // ✅ FIX
      data,
    });
  }

  async delete(id: string): Promise<ProjectType> {
    const prisma = await this.getPrisma();

    return prisma.project.delete({
      where: { id }, // ✅ FIX
    });
  }
}