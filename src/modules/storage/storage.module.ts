import { Module } from '@nestjs/common';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { CloudinaryService } from './cloudinary/cloudinary.service';
import { FileModule } from './file/file.module';

@Module({
  imports: [CloudinaryModule, FileModule],
  providers: [
    {
      provide: 'StorageService',
      useExisting: CloudinaryService,
    },
  ],
  exports: ['StorageService'],
})
export class StorageModule {}
