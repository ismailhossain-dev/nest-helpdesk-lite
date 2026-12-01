import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Ticket } from './ticket.interface.js';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { UpdateTicketsDto } from './dto/update-tickets.dto.js';
@Injectable()
export class TicketsService {
  //build a json
  private readonly tickets: Ticket[] = [
    {
      id: 1,
      subject: 'Cannot login to account',
      description: 'User cannot access the dashboard after login.',
      priority: 'high',
      status: 'open',
      createdAt: '2026-09-01T10:00:00.00Z',
    },
    {
      id: 2,
      subject: 'Password reset not working',
      description: 'User is not receiving the password reset email.',
      priority: 'high',
      status: 'open',
      createdAt: '2026-09-02T09:30:00.00Z',
    },
    {
      id: 3,
      subject: 'Dashboard loading slowly',
      description: 'The dashboard takes too much time to load.',
      priority: 'medium',
      status: 'open',
      createdAt: '2026-09-03T11:15:00.00Z',
    },
    {
      id: 4,
      subject: 'Profile picture not updating',
      description: 'User cannot update their profile picture.',
      priority: 'low',
      status: 'closed',
      createdAt: '2026-09-04T08:45:00.00Z',
    },
  ];

  private nextTricketId = 5;
  //GEt all tickets

  findAll(status?: Ticket['status'], priority?: Ticket['priority']) {
    let tickets = this.tickets;

    if (status) {
      //postman teke asa jei status gola match korbo segola rakbo
      tickets = tickets.filter((ticket) => ticket.status === status);
    }

    if (priority) {
      tickets = tickets.filter((ticket) => ticket.priority === priority);
    }

    return tickets;
  }

  //get single triket
  findOne(id: number) {
    const ticket = this.tickets.find((ticket) => ticket.id === id);
    if (!ticket) {
      throw new NotFoundException(`Ticket With Id ${id} Not Found`);
    }

    return ticket;
  }

  //------Create ticket--------
  create(CreateTicketDto: CreateTicketDto) {
    const ticket: Ticket = {
      id: this.nextTricketId++,
      subject: CreateTicketDto.subject,
      description: CreateTicketDto.description,
      status: 'open',
      priority: CreateTicketDto.priority,
      createdAt: new Date().toISOString(),
    };

    this.tickets.push(ticket);

    return ticket;
  }

  //---- Update ticket -------
  update(id: number, updateTicketsDto: UpdateTicketsDto) {
    const ticket = this.findOne(id);
    if (ticket.status === 'closed') {
      throw new BadRequestException('Colsed ticket can not be updated');
    }
    Object.assign(ticket, updateTicketsDto);
    return ticket;
  }

  closeTicket(id: number) {
    const ticket = this.findOne(id);
    if (ticket.status === 'closed') {
      throw new BadRequestException('Ticket is alredy colsed');
    }

    ticket.status = 'closed';
    return ticket;
  }
}
