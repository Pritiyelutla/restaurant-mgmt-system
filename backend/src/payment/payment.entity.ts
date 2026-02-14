import { User } from "src/users/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

export enum paymentType{
    CARD= "CARD",
    UPI= "UPI",
    WALLET= "WALLET",
}
@Entity("payment")
export class Payment{
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => User)
    user!: User;

    @Column({type:'enum', enum: paymentType})
    type!: paymentType;

    @Column()
    maskedValue!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}