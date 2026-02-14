import { IsEmail, IsEnum, IsNotEmpty, MinLength } from "class-validator";
import { Country } from "src/commons/enums/country.enum";
import { Role } from "src/commons/enums/role.enum";

export class CreateUserDto{
    @IsEmail({}, {message: 'valid email is required'})
    email! : string;

    @MinLength(8, {message: 'Password must be 8 characters long'})
    password!: string;

    @IsNotEmpty({message: 'Name is required'})
    name!: string;

    @IsNotEmpty({message: 'Role is required'})
    @IsEnum(Role)
    role!: Role;

    @IsNotEmpty({message: 'country is required'})
    @IsEnum(Country)
    country!: Country;
}