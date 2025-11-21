import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { Profile } from 'src/profile/entities/profile.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './interfaces/jwt-payload.interfaces';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    @InjectRepository(Profile) private readonly profileRepository: Repository<Profile>,
    private readonly jwtService: JwtService
  ) { }



  async login(loginUserDto: LoginUserDto) {

    const { email, password } = loginUserDto;

    const user = await this.userRepository.findOne({
      where: {
        email: email
      },
      select: { email: true, password: true, id: true }
    })

    if (!user) throw new UnauthorizedException("Usuario con ese email o contraseña no existe");

    if (!bcrypt.compareSync(password, user.password)) {
      throw new UnauthorizedException("Usuario con ese contraseña no existe");
    }


    user.password = "";

    return {
      ...user,
      token: this.getJwtToken({ id: user.id })
    };
  }


  async create(createUserDto: CreateUserDto) {
    try {

      const exists = await this.userRepository.findOne({
        where: { email: createUserDto.email }
      });

      if (exists) throw new BadRequestException("Este usuario ya existe");

      const profile = this.profileRepository.create({
        ...createUserDto.profileDto
      });

      const user = this.userRepository.create({
        email: createUserDto.email.toLowerCase(),
        isActive: true,
        password: bcrypt.hashSync(createUserDto.password, 10),
        profile: profile,
      });


      await this.userRepository.save(user);
      //await this.profileRepository.save(profile);

      user.password = ""

      return {
        ...user,
        token: this.getJwtToken({ id: user.id })
      };

    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException("Ha ocurrido un error inesperado");
    }
  }

  private getJwtToken(payload: JwtPayload) {
    const token = this.jwtService.sign(payload)
    return token;
  }

  async findAll(paginationDto: PaginationDto) {
    try {

      const { limit = 20, offset = 0 } = paginationDto


      const usuarios = await this.userRepository.find({
        skip: offset,
        take: limit,
        loadRelationIds: true,
        select: ["id", "email"]
      })


      return { usuarios };

    } catch (error) {
      throw new InternalServerErrorException("Ha ocurrido un error en la aplicacion")
    }
  }

  async findOne(id: number) {

    const usuario = await this.userRepository.findOneBy({
      id
    })

    if (!usuario) throw new NotFoundException("No se ha encontrado el usuario")

    return usuario;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {

    const usuario = await this.userRepository.preload({
      id: id,
      ...updateUserDto
    })

    if (!usuario) throw new NotFoundException("No se ha encontrado el usuario")


    await this.userRepository.save(usuario);

    return usuario;
  }

  async remove(id: number) {

    let user = await this.findOne(id);

    try {
        await this.userRepository.remove(user);
    } catch (error) {
      throw new InternalServerErrorException("Ha ocurrido un error al borrar el usuario")
    }

    return user;
  }
}
