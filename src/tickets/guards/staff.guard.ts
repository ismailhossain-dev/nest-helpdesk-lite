import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

@Injectable()
export class StaffGuard implements CanActivate {

  //-----My code------
  //----Tickets e close korte parbe only one user so eta verify kortechi----
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    const staffKey = request.headers['x-staff-key'];

    if (staffKey !== 'helpdesk-staff-secret') {
      throw new ForbiddenException('Staff access required');
    }

    return true;
  }
}
