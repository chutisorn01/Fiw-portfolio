import { BadRequestException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../../users/users.service';
import { AuthService } from '../auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: jest.Mocked<UsersService>;
  let jwtService: jest.Mocked<JwtService>;

  const mockPasswordHash = bcrypt.hashSync('Admin@123456', 4);
  const mockUser = {
    id: 'user-uuid-1',
    email: 'admin@portfolio.local',
    passwordHash: mockPasswordHash,
    refreshTokenHash: null as string | null,
    role: UserRole.SUPER_ADMIN,
    isActive: true,
    lastLoginAt: null as Date | null,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: {
            findByEmail: jest.fn(),
            findById: jest.fn(),
            updateRefreshTokenHash: jest.fn(),
            updateLastLogin: jest.fn(),
            updatePasswordHash: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            signAsync: jest.fn(),
            verifyAsync: jest.fn(),
          },
        },
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn().mockReturnValue(undefined),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    usersService = module.get(UsersService);
    jwtService = module.get(JwtService);
  });

  it('logs in a valid user and returns safe user + tokens', async () => {
    usersService.findByEmail.mockResolvedValue(mockUser);
    jwtService.signAsync
      .mockResolvedValueOnce('access-token')
      .mockResolvedValueOnce('refresh-token');
    usersService.updateRefreshTokenHash.mockResolvedValue(mockUser);
    usersService.updateLastLogin.mockResolvedValue(mockUser);

    const result = await service.login({
      email: 'admin@portfolio.local',
      password: 'Admin@123456',
    });

    expect(result.user.email).toBe('admin@portfolio.local');
    expect(result.tokens.accessToken).toBe('access-token');
    expect(result.tokens.refreshToken).toBe('refresh-token');
    expect(usersService.updateRefreshTokenHash).toHaveBeenCalledTimes(1);
  });

  it('throws UnauthorizedException for invalid password', async () => {
    usersService.findByEmail.mockResolvedValue(mockUser);

    await expect(
      service.login({
        email: 'admin@portfolio.local',
        password: 'wrong-password',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('throws UnauthorizedException when refresh token is missing', async () => {
    await expect(service.refresh(undefined)).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('throws BadRequestException when changing password with wrong current password', async () => {
    usersService.findById.mockResolvedValue(mockUser);

    await expect(
      service.changePassword('user-uuid-1', {
        currentPassword: 'wrong-password',
        newPassword: 'NewPassword@123',
      }),
    ).rejects.toThrow(BadRequestException);
  });
});

