import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
@Injectable()
export class TicketsService {
  constructor(private readonly prisma: PrismaService) {}

  //  create tickes
  async create(ticketData: {
    title: string;
    description: string;
    userId: string;
  }) {
    const ticket = await this.prisma.ticket.create({
      data: {
        title: ticketData.title,
        description: ticketData.description,
        userId: ticketData.userId,
      },
    });

    return {
      message: 'Ticket created successfully',
      data: ticket,
    };
  }

  // Get All ticket
  async findAll (){
    return this.prisma.ticket.findMany({
      select: {
        id: true,
        title: true,
        description: true,
        priority: true,
        status: true,
        userId: true
      }
    })
  }

  // Get Single ticket

  async findOne (id: string){
    return this.prisma.ticket.findUnique({
      where:{
        id: id
      }
    })
  }

  // Update Ticket

  // Delete Ticket
}
