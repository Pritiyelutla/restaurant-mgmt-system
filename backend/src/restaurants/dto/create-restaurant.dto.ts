import { Type } from "class-transformer";
import { IsArray, IsEnum, IsNotEmpty, IsNumber, IsString, ValidateNested } from "class-validator";
import { Country } from "src/commons/enums/country.enum";

class menuItemDto{
    @IsString()
    @IsNotEmpty()
    itemName!: string;

    @IsNumber()
    price!: number;
}

export class CreateRestaurantDto{
    @IsNotEmpty()
    name!: string;

    @IsString()
    @IsNotEmpty()
    cuisine!: string;

    @IsEnum(Country)
    country!: Country;

    @IsArray()
    @ValidateNested({each: true})
    @Type(() => menuItemDto)
    menu!: menuItemDto[];
}