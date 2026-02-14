import { OrderStatus } from "src/commons/enums/orderStatus.enum";
import { OrderItem } from "src/order-Items/order-item.entity";
import { User } from "src/users/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity("Orders")
export class Order{
    @PrimaryGeneratedColumn()
    id! :number;

    @ManyToOne(() => User)
    user!: User;

    @Column()
    restaurantId!: number;

    @OneToMany(() => OrderItem, (item) => item.order, {cascade: true})
    items!: OrderItem[];

    @Column({
        type: 'enum',
        enum: OrderStatus,
        default: OrderStatus.CREATED,     
    })
    status!: OrderStatus;

    @Column({type: 'decimal', precision:8, scale:2})
    totalAmount!: number;

    @CreateDateColumn()
    createdAt!: Date;
}