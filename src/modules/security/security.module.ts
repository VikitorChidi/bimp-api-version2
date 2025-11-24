import { Module } from '@nestjs/common';
import { AuthorizationModule } from "@security/authorization/authorization.module";
import { AuthenticationModule } from "@security/authentication/authentication.module";
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [AuthorizationModule, AuthenticationModule, AuthModule]
})
export class SecurityModule {}
