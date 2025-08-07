import {
    Controller, Get, Post, Put, Delete,
    Body, Param, UseGuards
  } from '@nestjs/common';
  import { ChallengesService } from './challenges.service';
  import { CreateChallengeDto } from './dto/create-challenge.dto';
  import { UpdateChallengeDto } from './dto/update-challenge.dto';
  import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
  import { Roles } from '../common/decorators/roles.decorator';
  import { AuthenticatedUser } from '../common/decorators/authenticated-user.decorator';
  
  @Controller('challenges')
  @UseGuards(JwtAuthGuard)
  @Roles('manager') // All routes here require 'manager' role
  export class ChallengesController {
    constructor(private readonly challengesService: ChallengesService) {}
  
    @Get()
    async findAll(@AuthenticatedUser() user: any) {
      return this.challengesService.findAll(user._id);
    }
  
    @Get(':id')
    findOne(@Param('id') id: string) {
      return this.challengesService.findOne(id);
    }
  
    @Post()
    create(@Body() dto: CreateChallengeDto, @AuthenticatedUser() user: any) {
      return this.challengesService.create({ ...dto, manager: user._id });
    }
  
    @Put(':id')
    update(@Param('id') id: string, @Body() dto: UpdateChallengeDto) {
      return this.challengesService.update(id, dto);
    }
  
    @Delete(':id')
    delete(@Param('id') id: string) {
      return this.challengesService.remove(id);
    }
  }
  