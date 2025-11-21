import { createParamDecorator, ExecutionContext, InternalServerErrorException } from "@nestjs/common";
import { use } from "passport";
import * as request from 'supertest';

export const GetUser = createParamDecorator(
      (data, ctx: ExecutionContext) => {
            
            const request = ctx.switchToHttp().getRequest();
            const user = request.user;

            if(!user) throw new InternalServerErrorException("User not found in request");

            return (!data) ? user : user[data]
      }
);