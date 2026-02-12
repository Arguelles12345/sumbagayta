import { Controller, Post, Body, Get, Param, Req } from '@nestjs/common';
import { AppService } from './app.service';
import type { HelloResponseDto } from './dto/hello.dto';
import type { Request } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('login')
  login(@Body() body: { username: string; password: string }) {
    const { username, password } = body;

    if (username === 'admin' && password === '1234') {
      return { message: 'Login successful' };
    } else {
      return { message: 'Invalid username or password' };
    }
  }

  @Get('hello/:John')
  getHelloName(@Param('name') name: string, @Req() req: Request): HelloResponseDto {
    return {
      message: `Hello, ${name}!`,
      at: new Date().toISOString(),
      url: `${req.protocol}://${req.get('host')}${req.originalUrl}`,
    };
  }
}
