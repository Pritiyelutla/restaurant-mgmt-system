import { Body, Controller, Delete, Get, Param, Post, Put, Req, UseGuards } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { JwtAuthGuard } from 'src/commons/gaurds/jwt-auth.guard';
import { RolesGaurd } from 'src/commons/gaurds/roles.guard';
import { Roles } from 'src/commons/decorators/roles.decorator';
import { Role } from 'src/commons/enums/role.enum';

@Controller('restaurants')
@UseGuards(JwtAuthGuard, RolesGaurd)

export class RestaurantsController {
    constructor(
        private readonly restaurantService: RestaurantsService
    ){}

    @Post()
    @Roles(Role.ADMIN, Role.MANAGER)
    createRestaurant(@Body() dto: CreateRestaurantDto){
        return this.restaurantService.createRestaurant(dto);
    }

    @Get()
    @Roles(Role.ADMIN, Role.MANAGER, Role.MEMBER)
    findAll(@Req() req:any){
        return this.restaurantService.getAllRestaurants(req.user);
    }

    @Get(":id")
    @Roles(Role.ADMIN, Role.MANAGER, Role.MEMBER)
    findById(@Req() req: any, @Param('id') id:number){
        return this.restaurantService.getRestaurantById(req,+id);
    }

    @Put(":id")
    @Roles(Role.ADMIN, Role.MANAGER)
    update(@Param("id") id:number, @Body() body: any){
        return this.restaurantService.updateRestaurant(+id, body);
    }

    @Delete(":id")
    @Roles(Role.ADMIN)
    remove(@Param("id") id: number){
        return this.restaurantService.deleteRestaurant(+id);
    }
}
