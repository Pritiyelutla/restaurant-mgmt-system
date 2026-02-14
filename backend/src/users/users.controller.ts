import { Body, Controller, Delete, Get, Param, Patch, Post, Req, Request, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from 'src/commons/gaurds/jwt-auth.guard';
import { Public } from 'src/commons/decorators/public.decorator';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService){}

    @Public()
    @Post('register')
    register(@Body() createUserDto: CreateUserDto){
        return this.userService.createUser(createUserDto);
    }

    @UseGuards(JwtAuthGuard)
    @Get()
    findAll() {
        return this.userService.findAll();
    }

    @UseGuards(JwtAuthGuard)
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.userService.findOne(+id);
    }

    @UseGuards(JwtAuthGuard)
    @Patch(':id')
    update(@Param('id') id: string, @Body() updateUserDto: Partial<CreateUserDto>) {
        return this.userService.update(+id, updateUserDto);
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.userService.remove(+id);
    }

    @UseGuards(JwtAuthGuard)
    @Get('profile/me')
    getProfile(@Request() req) {
        return req.user;
    }

}
