import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('signup')
  async signup(@Body('email') email: string, @Body('password') password: string, @Body('firstName') firstName: string, @Body('lastName') lastName: string) {
    if (!email || !password || !firstName || !lastName) {
      throw new BadRequestException('Missing required fields');
    }
    return this.userService.createUser(email, password, firstName, lastName);
  }
}
