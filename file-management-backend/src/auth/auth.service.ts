import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { LoginUserDto } from '../user/user/dto/login-user.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async signIn(
    loginUserDto: LoginUserDto,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    const { email, password } = loginUserDto;

    const user = await this.prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, password: true },
    });

    if (!user) {
      throw new HttpException(
        'Email or password is wrong',
        HttpStatus.NOT_FOUND,
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new HttpException(
        'Email or password is wrong',
        HttpStatus.NOT_FOUND,
      );
    }

    const payload = { id: user.id, email: user.email };

    const accessSecret = process.env.JWT_ACCESS_SECRET;
    const accessExpires = process.env.JWT_ACCESS_EXPIRES;

    if (!accessSecret || !accessExpires) {
      throw new Error(
        'JWT_ACCESS_SECRET or JWT_ACCESS_EXPIRES is not defined in .env',
      );
    }
    const accessToken = this.jwtService.sign(payload, {
      secret: accessSecret,
      expiresIn: accessExpires,
    });
    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET,
      expiresIn: process.env.JWT_REFRESH_EXPIRES,
    });

    return { accessToken, refreshToken };
  }

  async refreshTokenService(refreshToken: string) {
    console.log('hereeeeeeeeeeee');
    try {
      const payload = await this.jwtService.verifyAsync<{
        id: number;
        email: string;
      }>(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET,
      });
      if (payload.id && typeof payload.id === 'number') {
        const user = await this.prisma.user.findUnique({
          where: { id: payload.id },
        });
        if (!user) {
          throw new HttpException('user not found ', HttpStatus.UNAUTHORIZED);
        }
      }

      const newAccessToken = this.jwtService.sign(
        { id: payload.id, email: payload.email },
        {
          secret: process.env.JWT_ACCESS_SECRET,
          expiresIn: process.env.JWT_ACCESS_EXPIRES,
        },
      );

      return { accessToken: newAccessToken };
    } catch (e) {
      console.error(e);
      throw new HttpException('Please login again', HttpStatus.UNAUTHORIZED);
    }
  }

  logout() {
    return;
  }
}
