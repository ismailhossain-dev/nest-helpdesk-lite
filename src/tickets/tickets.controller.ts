import { Controller, Get, Param } from '@nestjs/common';
import {TicketsService} from './tickets.service.js'
// This is controller route
@Controller('tickets')
export class TicketsController {
    //----------My code--------
    // connect with service
    constructor (private readonly TicketsService: TicketsService ){}
    // This is my get route in controller
    @Get()
    findAll(){
        return this.TicketsService.findAll();
    }
    
    //Retrvie single tricket
    @Get(':id')
    findOne (@Param('id') id:number){
        return this.TicketsService.findOne(id)
    }
}
