import { Module } from '@nestjs/common';
import { CloudinaryService } from './cloudinary.service';
import { LoggerModule } from '@common/logger/logger.module';

@Module({
  imports: [LoggerModule],
  providers: [CloudinaryService],
  exports: [CloudinaryService],
})
export class CloudinaryModule {} 