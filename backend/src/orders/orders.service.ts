import { Body, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from './order.entity';
import { Repository } from 'typeorm';
import { OrderItem } from 'src/order-Items/order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { User } from 'src/users/user.entity';
import { Role } from 'src/commons/enums/role.enum';
import { OrderStatus } from 'src/commons/enums/orderStatus.enum';
import { NotFoundError } from 'rxjs';

@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(Order)
        private orderRepo: Repository<Order>,
        @InjectRepository(OrderItem)
        private OrderItemRepo: Repository<OrderItem>,
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ){}

    async getMyOrders(){
        return await this.orderRepo.find();
    }

    async createOrder(dto: CreateOrderDto, userId: number) {
  const user = await this.userRepository.findOne({
    where: { id: userId },
  });

  if (!user) {
    throw new NotFoundException('User not found');
  }

  const total = dto.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const order = this.orderRepo.create({
    user,
    restaurantId: dto.restaurantId,
    totalAmount: total,
    items: dto.items.map((i) =>
      this.OrderItemRepo.create({ ...i }),
    ),
  });

  return this.orderRepo.save(order);
}


    async checkoutOrder(orderId: number, user:User){
        const order = await this.orderRepo.findOne({
            where: {id: orderId},
        })

        if(!order){
            throw new NotFoundException("Order not found");
        }

        order.status= OrderStatus.PAID;
        return this.orderRepo.save(order);
    }

    async cancelOrder(orderId:number, user: User){
        if(user.role == Role.MEMBER){
            throw new ForbiddenException("Members can not cancel the order");
        }

        const order = await this.orderRepo.findOne({where:{id: orderId}});

        if(!order){
            throw new NotFoundException("Order to cancel not found");
        }

        order.status = OrderStatus.CANCELLED;
        this.orderRepo.save(order);
    }
}
