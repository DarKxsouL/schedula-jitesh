import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth/guards/jwt-auth/jwt-auth.guard';
import { RolesGuard } from './auth/guards/roles/roles.guard';
import { Roles } from './auth/decorators/roles/roles.decorator';

interface RequestWithUser {
  user: {
    sub: string;
    role: string;
  };
}

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class AppController {
  @Get('doctor/profile')
  @Roles('DOCTOR')
  getDoctorProfile(@Request() req: RequestWithUser) {
    return {
      message: 'Welcome Doctor! Here is your secure dashboard.',
      user: req.user,
    };
  }

  @Get('patient/profile')
  @Roles('PATIENT')
  getPatientProfile(@Request() req: RequestWithUser) {
    return {
      message: 'Welcome Patient! Here are your secure medical records.',
      user: req.user,
    };
  }
}
