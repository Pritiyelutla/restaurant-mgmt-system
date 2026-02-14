import { Body, Controller, Put, Req } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { Roles } from 'src/commons/decorators/roles.decorator';
import { Role } from 'src/commons/enums/role.enum';
import { UpdatePaymentDto } from './dto/update-payment.dto';

@Controller('payment')
export class PaymentController {
    constructor(private readonly paymentService: PaymentService){}

    @Put()
    @Roles(Role.ADMIN)
    update(@Body() dto:UpdatePaymentDto, @Req() req:any){
        return this.paymentService.updatePaymentMethod(dto, req.user);
    }
}
