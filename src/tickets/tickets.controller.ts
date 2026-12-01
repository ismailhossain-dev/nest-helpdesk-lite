import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import { Ticket } from './ticket.interface.js';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { FilterTicketsQueryDto } from './dto/filter-tickets-query.dto.js';
// This is controller route
@Controller('tickets')
export class TicketsController {
  //----------My code--------
  // connect with service
  constructor(private readonly TicketsService: TicketsService) {}
  // This is my get route in controller

  //get url data from postman using @Query
 @Get()
findAll(@Query() filters: FilterTicketsQueryDto) {
  return this.TicketsService.findAll(
    filters.status,
    filters.priority,
  );
}

  //Retrvie single tricket
  @Get(':id')
  //ParseIntPipe used for comes cient id covert to number
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.TicketsService.findOne(id);
  }

  @Post()

  //@Body mardome client teke data nitechi
  Create(@Body() CreateTicketDto: CreateTicketDto) {
    return this.TicketsService.create(CreateTicketDto);
  }
}
