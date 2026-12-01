import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import { Ticket } from './ticket.interface.js';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { FilterTicketsQueryDto } from './dto/filter-tickets-query.dto.js';
import { UpdateTicketsDto } from './dto/update-tickets.dto.js';
import { StaffGuard } from './guards/staff.guard.js';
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
    return this.TicketsService.findAll(filters.status, filters.priority);
  }

  //Retrvie single tricket
  @Get(':id')
  //ParseIntPipe used for comes cient id covert to number
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.TicketsService.findOne(id);
  }

  @Post()

  //@Body mardome client teke data nitechi
  create(@Body() CreateTicketDto: CreateTicketDto) {
    return this.TicketsService.create(CreateTicketDto);
  }

  //update ticket data
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTicketsDto: UpdateTicketsDto,
  ) {
    return this.TicketsService.update(id, updateTicketsDto);
  }

  //-----ei route e hit korle status closed hoye jabe------
  @UseGuards(StaffGuard)
  //ei route ta access korte parbe jodi postman headers key=x-staff-key and value =helpdesk-staff-secret > eta dile coled hobe
  @Patch(':id/close')
  closeTicket(@Param('id', ParseIntPipe) id: number) {
    return this.TicketsService.closeTicket(id);
  }
}
