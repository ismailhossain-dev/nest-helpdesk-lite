import { Injectable } from '@nestjs/common';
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
    },
    {
      id: 9,
      subject: 'Incorrect user information displayed',
      description: 'The profile page displays incorrect user information.',
      priority: 'low',
      status: 'closed',
      createdAt: '2026-09-09T13:40:00.00Z',
    },
    {
      id: 10,
      subject: 'Search functionality not working',
      description: 'Users cannot find tickets using the search functionality.',
      priority: 'medium',
      status: 'open',
      createdAt: '2026-09-10T15:25:00.00Z',
    },
  ];


  findAll() {
    return this.tickets;
  }
  
  //get single triket
  findOne(id: number){
    return this.tickets.find((ticket)=> ticket.id === id)
  }
}
