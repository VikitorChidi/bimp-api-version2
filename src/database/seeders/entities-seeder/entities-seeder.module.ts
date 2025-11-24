import { Module } from "@nestjs/common";
import { EntitiesSeederService } from "./entities-seeder.service";
import { LoggerModule } from '@common/logger/logger.module';
import { TypeOrmModule } from "@nestjs/typeorm";
import { Permission } from '@security/authorization/permission/entities/permission.entity';
import { Role } from '@security/authorization/role/entities/role.entity';
import { User } from '@user-domain/user/entities/user.entity';
import { Auth } from '@security/authentication/entities/auth.entity';


@Module({
  providers: [EntitiesSeederService],
  exports: [EntitiesSeederService],
  imports: [
    LoggerModule,
    TypeOrmModule.forFeature([User, Auth, Role, Permission]),
  ]
})
export class EntitiesSeederModule {}
