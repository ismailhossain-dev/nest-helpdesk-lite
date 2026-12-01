import { IsIn, IsOptional } from 'class-validator';

//filed gola optional hobe because filtering na korle o data deka jabe
export class FilterTicketsQueryDto {
  @IsOptional()
  @IsIn(['open', 'closed'])
  status: 'open' | 'closed';

  @IsOptional()
  @IsIn(['low', 'medium', 'high'])
  priority: 'low' | 'medium' | 'high';
}
