import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import { Ticket } from './ticket.interface.js';
// This is controller route
@Controller('tickets')
export class TicketsController {
  //----------My code--------
  // connect with service
  constructor(private readonly TicketsService: TicketsService) {}
  // This is my get route in controller

  //get url data from postman using @Query
  @Get()
  findAll(
    @Query('status') status?: Ticket['status'],
    @Query('priority') priority?: Ticket['priority'],
  ) {
    return this.TicketsService.findAll(status, priority);
  }

  //Retrvie single tricket
  @Get(':id')
  //ParseIntPipe used for comes cient id covert to number
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.TicketsService.findOne(id);
  }
}
