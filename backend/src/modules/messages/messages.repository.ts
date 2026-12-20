import { Injectable } from '@nestjs/common';
import { Message, MessageStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { CreateMessageDto, QueryMessagesDto } from './dto/message.dto';

@Injectable()
export class MessagesRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateMessageDto, ipHash: string | null): Promise<Message> {
    return this.prisma.message.create({
      data: {
        name: dto.name,
        email: dto.email,
        subject: dto.subject,
        message: dto.message,
        ipHash,
        status: MessageStatus.UNREAD,
      },
    });
  }

  async findMany(
    query: QueryMessagesDto,
  ): Promise<{ items: Message[]; total: number }> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;

    const where: Prisma.MessageWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.q
        ? {
            OR: [
              { name: { contains: query.q, mode: 'insensitive' } },
              { email: { contains: query.q, mode: 'insensitive' } },
              { subject: { contains: query.q, mode: 'insensitive' } },
              { message: { contains: query.q, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.message.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.message.count({ where }),
    ]);

    return { items, total };
  }

  findById(id: string): Promise<Message | null> {
    return this.prisma.message.findUnique({ where: { id } });
  }

  updateStatus(id: string, status: MessageStatus): Promise<Message> {
    return this.prisma.message.update({
      where: { id },
      data: { status },
    });
  }

  delete(id: string): Promise<Message> {
    return this.prisma.message.delete({ where: { id } });
  }
}

