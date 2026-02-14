import { Country } from "src/commons/enums/country.enum";
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('restaurants')
export class Restaurant{

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column()
    cuisine!: string;

    @Column({type: 'enum', enum: Country})
    country!: Country;

    @Column({type: 'json'})
    menu!: {
        itemName: string;
        price: number;
    }[];

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updateAt!: Date;

}