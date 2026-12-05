
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

// import { TicketsModule } from './tickets/tickets.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { UsersModule } from './users/users.module.js';
import { TicketsModule } from './tickets/tickets.module.js';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TicketsModule,
    UsersModule,
    PrismaModule,
  ],
})
export class AppModule {}
