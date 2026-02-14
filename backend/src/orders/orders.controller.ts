import { Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Roles } from 'src/commons/decorators/roles.decorator';
import { Role } from 'src/commons/enums/role.enum';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrdersController {
    constructor(
        private readonly orderService: OrdersService
    ){}

    @Get()
    @Roles(Role.ADMIN, Role.MANAGER)
    get(){
        return this.orderService.getMyOrders();
    }

    @Post()
    create(@Body() dto: CreateOrderDto, @Req() req: any){
        return this.orderService.createOrder(dto, req.user.userId);
    }

    @Post(":id/checkout")
    checkout(@Param("id") id:number, @Req() req:any ){
        return this.orderService.checkoutOrder(+id, req.user);
    }

    @Post(":id/cancel")
    @Roles(Role.ADMIN, Role.MANAGER)
    cancel(@Param("id") id:number, @Req() req:any)
    {
        this.orderService.cancelOrder(+id, req.user);
    }
}
