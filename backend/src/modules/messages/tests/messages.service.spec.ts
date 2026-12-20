import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { MessageStatus } from '@prisma/client';
import { MessagesRepository } from '../messages.repository';
import { MessagesService } from '../messages.service';

describe('MessagesService', () => {
  let service: MessagesService;
  let repository: jest.Mocked<MessagesRepository>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MessagesService,
        {
          provide: MessagesRepository,
          useValue: {
            create: jest.fn(),
            findMany: jest.fn(),
            findById: jest.fn(),
            updateStatus: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<MessagesService>(MessagesService);
    repository = module.get(MessagesRepository);
  });

  it('hashes IP and stores contact message', async () => {
    repository.create.mockResolvedValue({
      id: 'msg-1',
      name: 'User',
      email: 'user@example.com',
      subject: 'Hello',
      message: 'Body',
      status: MessageStatus.UNREAD,
      ipHash: 'hashed',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const result = await service.submitContact(
      {
        name: 'User',
        email: 'user@example.com',
        subject: 'Hello',
        message: 'Body',
      },
      '127.0.0.1',
    );

    expect(result).toEqual({ id: 'msg-1', submitted: true });
    expect(repository.create).toHaveBeenCalledWith(
      expect.any(Object),
      expect.stringMatching(/^[a-f0-9]{64}$/),
    );
  });

  it('throws NotFoundException when updating status of missing message', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(
      service.updateStatus('missing', { status: MessageStatus.READ }),
    ).rejects.toThrow(NotFoundException);
  });
});

