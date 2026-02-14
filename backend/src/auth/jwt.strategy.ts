import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { UsersService } from "src/users/users.service";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
    constructor(private userService: UsersService){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: '3dF!9kL@2xP#7qR$8vW^1mZ%6tY&4aB',
        });
    }

    async validate(payLoad: any) {
           return {
      userId: payLoad.sub,
      role: payLoad.role,
      country: payLoad.country,
    };
    }
}