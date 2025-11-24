import { Controller, Get, Head } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '@common/decorators/public.decorator';

@ApiTags('System Endpoints')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Public()
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Public()
  @Head()
  healthCheck(): void {
    // Handles HEAD requests for health checks from Render
    // Returns 200 OK by default
  }
}
