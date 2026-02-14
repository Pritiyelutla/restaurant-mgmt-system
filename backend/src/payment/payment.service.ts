import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Payment } from './payment.entity';
import { Repository } from 'typeorm';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { User } from 'src/users/user.entity';

@Injectable()
export class PaymentService {
    constructor(
        @InjectRepository(Payment)
        private paymentRepo: Repository<Payment>,
    ){}

    async updatePaymentMethod(dto: UpdatePaymentDto, user:User){
        let payment = await this.paymentRepo.findOne({
            where: {user: {id: user.id}},
            relations: ['user'],
        });

        if(!payment){
            payment = this.paymentRepo.create({
                user,
                ...dto,
            });
        }else{
            payment.type = dto.type;
            payment.maskedValue = dto.maskedValue;
        }

        return this.paymentRepo.save(payment);
    }
}
