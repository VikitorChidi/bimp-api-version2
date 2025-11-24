import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PendingUserService } from './pending-user.service';
import { CreatePendingUserDto } from './dto/create-pending-user.dto';
import { UpdatePendingUserDto } from './dto/update-pending-user.dto';

@Controller('pending-user')
export class PendingUserController {
  constructor(private readonly pendingUserService: PendingUserService) {}

  @Post()
  create(@Body() createPendingUserDto: CreatePendingUserDto) {
    return this.pendingUserService.create(createPendingUserDto);
  }

  @Get()
  findAll() {
    return this.pendingUserService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pendingUserService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePendingUserDto: UpdatePendingUserDto) {
    return this.pendingUserService.update(+id, updatePendingUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.pendingUserService.remove(+id);
  }
}
