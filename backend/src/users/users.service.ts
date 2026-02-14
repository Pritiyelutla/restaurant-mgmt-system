import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ){}


    async createUser(createUserDto: CreateUserDto){
        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
        const email = createUserDto.email;
        const u = await this.findByEmail(email);
        if(u){
            return "this email id already exists..";
        }
        const user = this.userRepository.create({
            ...createUserDto,
            password: hashedPassword,
        });
        return this.userRepository.save(user);
    }

    async findByEmail(email: string): Promise<User | null>{
        return this.userRepository.findOne({where: {email}});
    }

    async validateUser(email: string, password: string): Promise<User | null>{
        console.log("Email received: ", email);
        const user = await this.findByEmail(email);

        console.log("User ", user?.id);
        if(!user) return null;

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) return null;

        return user;
    }

    async findAll(): Promise<User[]> {
        return this.userRepository.find();
    }

    async findOne(id: number): Promise<User | null> {
        return this.userRepository.findOne({ where: { id } });
    }

    async update(id: number, updateUserDto: Partial<CreateUserDto>) {
    if (updateUserDto.password) {
        updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }
    await this.userRepository.update(id, updateUserDto);
    return this.findOne(id);
    }

    async remove(id: number) {
        const user = await this.findOne(id);
        if (!user) return { error: 'User not found' };
        await this.userRepository.delete(id);
        return { message: 'User deleted successfully' };
    }

}
