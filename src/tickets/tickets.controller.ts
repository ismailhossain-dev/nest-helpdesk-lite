
import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { TicketsService } from './tickets.service.js';

@Controller('tickets')
export class TicketsController {

  // Dependency Injection
  constructor(
    private readonly ticketsService: TicketsService,
  ) {}

  // Create Ticket
  @Post()
  create(
    @Body() body: {
      title: string;
      description: string;
      userId: string
    },
  ) {
    return this.ticketsService.create(body);
  }

  @Get()
  findAll (){
    return this.ticketsService.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id:string){
    return this.ticketsService.findOne(id)
  }

  

}
