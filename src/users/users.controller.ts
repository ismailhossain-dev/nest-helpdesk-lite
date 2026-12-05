import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('auth')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // POST: Create User
  @Post('register')
  create(@Body() body: { name: string; email: string; password: string }) {
    return this.usersService.create(body);
  }

  // GET: All Users
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  // GET: Single User
  @Get('users/:id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  // PATCH: Update User
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: { name?: string; email?: string },
  ) {
    return this.usersService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
