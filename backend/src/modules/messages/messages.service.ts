import { Injectable, NotFoundException } from '@nestjs/common';
import { Message } from '@prisma/client';
import { createHash } from 'crypto';
import {
  CreateMessageDto,
  QueryMessagesDto,
  UpdateMessageStatusDto,
} from './dto/message.dto';
import { MessagesRepository } from './messages.repository';

@Injectable()
export class MessagesService {
  constructor(private readonly messagesRepository: MessagesRepository) {}

  async submitContact(
    dto: CreateMessageDto,
    clientIp?: string,
  ): Promise<{ id: string; submitted: boolean }> {
    const ipHash = clientIp
      ? createHash('sha256').update(clientIp).digest('hex')
      : null;

    const created = await this.messagesRepository.create(dto, ipHash);
    return { id: created.id, submitted: true };
  }

  async findAll(query: QueryMessagesDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const { items, total } = await this.messagesRepository.findMany(query);
    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };
  }

  async findOne(id: string): Promise<Message> {
    const message = await this.messagesRepository.findById(id);
    if (!message) {
      throw new NotFoundException('Message not found');
    }
    return message;
  }

  async updateStatus(
    id: string,
    dto: UpdateMessageStatusDto,
  ): Promise<Message> {
    const existing = await this.messagesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Message not found');
    }
    return this.messagesRepository.updateStatus(id, dto.status);
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const existing = await this.messagesRepository.findById(id);
    if (!existing) {
      throw new NotFoundException('Message not found');
    }
    await this.messagesRepository.delete(id);
    return { deleted: true };
  }
}

