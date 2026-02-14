import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/users/user.entity';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UsersService,
        private readonly jwtService: JwtService,
    ){}

    async login(email: string, password: string){
        const user: User | null = await this.userService.validateUser(email, password);

        if(!user){
            return {error: 'Invalid login credentials'}
        }

        const payLoad = {sub: user.id, country: user.country, role: user.role};
        return {
            access_token: this.jwtService.sign(payLoad),
        };
    }
}
