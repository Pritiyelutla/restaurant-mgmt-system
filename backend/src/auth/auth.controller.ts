import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from 'src/commons/decorators/public.decorator';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService){}

    @Public()
    @Post('login')
    async login(@Body() body:{email: string; password: string}){
        console.log("In auth controller");
        return this.authService.login(body.email, body.password);
    }
}
