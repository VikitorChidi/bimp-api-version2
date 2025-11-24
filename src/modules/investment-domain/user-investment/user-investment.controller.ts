import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UserInvestmentService } from './user-investment.service';
import { CreateUserInvestmentDto } from './dto/create-user-investment.dto';
import { UpdateUserInvestmentDto } from './dto/update-user-investment.dto';

@Controller('user-investment')
export class UserInvestmentController {
  constructor(private readonly userInvestmentService: UserInvestmentService) {}

  @Post()
  create(@Body() createUserInvestmentDto: CreateUserInvestmentDto) {
    return this.userInvestmentService.create(createUserInvestmentDto);
  }

  @Get()
  findAll() {
    return this.userInvestmentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userInvestmentService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserInvestmentDto: UpdateUserInvestmentDto) {
    return this.userInvestmentService.update(+id, updateUserInvestmentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userInvestmentService.remove(+id);
  }
}
