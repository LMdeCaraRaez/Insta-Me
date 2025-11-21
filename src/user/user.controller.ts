import { Body, Controller, Delete, Get, Param, Patch, Post, Query, SetMetadata, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { GetUser } from './decorators/get-user.decorator';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { UserRoleGuard } from './guards/user-role/user-role.guard';
import { UserService } from './user.service';
import { RoleProtected } from './decorators/role-protected.decorator';
import { ValidRoles } from './interfaces/valid-roles';
import { Auth } from './decorators/auth.decorator';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post('register')
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Post('login')
  loginUser(@Body() loginUserDto: LoginUserDto) {
    return this.userService.login(loginUserDto)
  }

  // Ruta para hacer pruebas con autenticación y decoradores customizados
  @Get('private')
  @UseGuards(AuthGuard())
  testingPrivateRoute(/*@Req() request: Express.Request*/ @GetUser('data') user: User) {
    //console.log(request.user)

    return {
      ok: true,
      user: user,
    }
  }

  // @SetMetadata('roles', ['admin', 'super-user']) Cómo se hacia la validación antes de crear el decorador

  // Ruta para hacer pruebas con autenticación y decoradores customizados
  @Get('private2')
  @RoleProtected( ValidRoles.superUser )
  @UseGuards(AuthGuard(), UserRoleGuard )
  testingPrivateRoute2(@GetUser('data') user: User) {

    return {
      ok: true,
      user: user,
    }
  }

  // Ruta para hacer pruebas con autenticación y decoradores customizados
  @Get('private3')
  @Auth(ValidRoles.admin)
  testingPrivateRoute3(@GetUser('data') user: User) {

    return {
      ok: true,
      user: user,
    }
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.userService.findAll(paginationDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
