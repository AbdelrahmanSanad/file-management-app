import {
  Controller,
  Post,
  Body,
  Res,
  Req,
  UnauthorizedException,
  HttpCode,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginUserDto } from 'src/user/user/dto/login-user.dto';
import { Public } from 'src/decorators/publicRouteDecorator';
import { Request, Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Public()
  @Post('login')
  @HttpCode(200)
  async signIn(
    @Body() loginUserDto: LoginUserDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { accessToken, refreshToken } =
      await this.authService.signIn(loginUserDto);
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'strict',
      path: '/',
      // maxAge: 7 * 24 * 60 * 60 * 1000, //7 days ,
      maxAge: 10 * 60 * 1000, //10 min test
    });

    return { accessToken };
  }

  @Public()
  @Post('refreshToken')
  async refreshToken(@Req() req: Request) {
    console.log('here');
    const refreshToken: unknown = await req.cookies['refreshToken'];
    if (!refreshToken || typeof refreshToken !== 'string') {
      throw new UnauthorizedException('No Refresh token provided');
    } else if (typeof refreshToken === 'string') {
      return this.authService.refreshTokenService(refreshToken);
    }
  }
}
