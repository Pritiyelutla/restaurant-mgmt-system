import { Order } from "src/orders/order.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('order-items')
export class OrderItem{
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Order, (order) => order.items)
    order!: Order;

    @Column()
    itemName!: string;

    @Column()
    quantity!: number;

    @Column()
    price!: number;
}