import { Controller, Post, Body, Get } from '@nestjs/common';
import { AppService } from './app.service';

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
}
