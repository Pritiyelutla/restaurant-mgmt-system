import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Restaurant } from './restaurants.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { Role } from 'src/commons/enums/role.enum';
import { User } from 'src/users/user.entity';

@Injectable()
export class RestaurantsService {
    constructor(
        @InjectRepository(Restaurant)
        private readonly restaurantRepository: Repository<Restaurant>,
    ){}

    async createRestaurant(createRestaurantDto: CreateRestaurantDto){
        const restaurant = this.restaurantRepository.create(createRestaurantDto);
        return this.restaurantRepository.save(restaurant);
    }

    async getAllRestaurants(user: User):Promise<Restaurant[]>{
        if(user.role == Role.ADMIN){
            return this.restaurantRepository.find();
        }

        return this.restaurantRepository.find({
            where:{country: user.country},
        });
    }

    async getRestaurantById(user: User, id: number): Promise<Restaurant>{
        const restaurant = await this.restaurantRepository.findOne({
            where:{id}
        });

        if(!restaurant){
            throw new NotFoundException("restaurant not found with given id");
        }

        if((user.role == Role.MEMBER)){
            throw new ForbiddenException("Access denied");
        }
        return restaurant;
    }

    async updateRestaurant(
    id: number,
    data: Partial<Restaurant>
    ): Promise<Restaurant> {

        const restaurant = await this.restaurantRepository.findOne({ where: { id } });

        if (!restaurant) {
            throw new Error('Restaurant not found');
        }

        Object.assign(restaurant, data);
        return this.restaurantRepository.save(restaurant);
    }

    async deleteRestaurant(id: number): Promise<{ message: string }> {
    const r = await this.restaurantRepository.findOne({where: {id}});
        if (!r){
            throw new NotFoundException("restaurant not found");
        }
        await this.restaurantRepository.delete(id);
        return { message: 'restaurant deleted successfully' };
  }
}


