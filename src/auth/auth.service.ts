import { Injectable } from '@nestjs/common';
import { MailService } from '../mail/mail.service';
import { User } from 'better-auth';

@Injectable()
export class AuthService {
  constructor(private readonly mailService: MailService) {}

  async resetPasswordMail(user: User, url: string) {
    await this.mailService.sendMail(
      user.email,
      'Reset Password',
      'Reset your password',
      'reset_password',
      {
        name: user.name,
        url,
      },
    );
  }
  async sendVerificationMail(user: User, url: string) {
    await this.mailService.sendMail(
      user.email,
      'Email Verification',
      'Please verify your email',
      'verify',
      {
        name: user.name,
        url,
      },
    );
  }
}
