import { Injectable, NotFoundException } from '@nestjs/common';
import { Ticket } from './ticket.interface.js';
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
    {
      id: 5,
      subject: 'Payment transaction failed',
      description:
        "User's payment transaction failed despite sufficient balance.",
      priority: 'high',
      status: 'open',
      createdAt: '2026-09-05T14:20:00.00Z',
    },
    {
      id: 6,
      subject: 'Email notification not received',
      description:
        'User is not receiving email notifications for account activities.',
      priority: 'medium',
      status: 'open',
      createdAt: '2026-09-06T12:10:00.00Z',
    },
    {
      id: 7,
      subject: 'Unable to upload documents',
      description: 'Document upload fails when the file size exceeds 5MB.',
      priority: 'medium',
      status: 'closed',
      createdAt: '2026-09-07T16:30:00.00Z',
    },
    {
      id: 8,
      subject: 'Application crashes unexpectedly',
      description:
        'The application crashes when users navigate to the settings page.',
      priority: 'high',
      status: 'open',
      createdAt: '2026-09-08T07:50:00.00Z',
    }
  ];

  //GEt all tickets

  findAll(status?: Ticket['status'] , priority?: Ticket['priority']) {
    let tickets = this.tickets;
    
    if(status){
        //postman teke asa jei status gola match korbo segola rakbo
        tickets = tickets.filter((ticket)=> ticket.status === status)
    }

    if(priority){
        tickets= tickets.filter((ticket)=> ticket.priority === priority)
    }

    return tickets;
  }
  
  //get single triket
  findOne (id:number){
    const ticket = this.tickets.find((ticket)=> ticket.id === id);
    if(!ticket){
        throw new NotFoundException(`Ticket With Id ${id} Not Found`)
    }

    return ticket;
  }
}
