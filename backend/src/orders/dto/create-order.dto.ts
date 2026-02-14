import { Type } from "class-transformer";
import { IsArray, IsNumber, IsString, ValidateNested } from "class-validator";

class OrderItemDto{
    @IsString()
    itemName!: string;

    @IsNumber()
    quantity!: number;

    @IsNumber()
    price!: number;
}


export class CreateOrderDto{
    @IsNumber()
    restaurantId!: number;

    @IsArray()
    @ValidateNested({each: true})
    @Type(() => OrderItemDto)
    items!: OrderItemDto[];
}