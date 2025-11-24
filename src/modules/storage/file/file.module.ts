import { Module } from '@nestjs/common';
import { FileService } from './file.service';
import { FileController } from './file.controller';
import {LoggerModule} from "@common/logger/logger.module";
import {TypeOrmModule} from "@nestjs/typeorm";
import {File} from "@storage/file/entities/file.entity";

@Module({
  controllers: [FileController],
  providers: [FileService],
  imports: [LoggerModule, TypeOrmModule.forFeature([File])]
})
export class FileModule {}
