import { IsEnum, IsNotEmpty, IsString } from "class-validator";
import { paymentType } from "../payment.entity";

export class UpdatePaymentDto{
    @IsEnum(paymentType)
    type!: paymentType;

    @IsString()
    @IsNotEmpty()
    maskedValue!: string;
}