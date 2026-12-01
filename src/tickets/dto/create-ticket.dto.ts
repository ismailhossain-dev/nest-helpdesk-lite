import { IsIn, IsNotEmpty, IsString } from 'class-validator';

// Incoming JSON data validation
export class CreateTicketDto {
  // Must be failed will be required
  @IsString()
  @IsNotEmpty()
  subject: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsIn(['low', 'medium', 'high'])
  priority: 'low' | 'medium' | 'high';
}