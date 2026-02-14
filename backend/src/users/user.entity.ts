import { Country } from "src/commons/enums/country.enum";
import { Role } from "src/commons/enums/role.enum";
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({unique: true})
    email!: string;

    @Column()
    name!: String;

    @Column()
    password!: string;

    @Column({type: 'enum', enum: Role})
    role!: Role;

    @Column({type:'enum', enum: Country})
    country!: Country;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}