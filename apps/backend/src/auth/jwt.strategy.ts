
import { Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private usersService: UsersService) {
    super({
      jwtFromRequest: (req) => {
        let token = null;
        if (req && req.cookies) {
          token = req.cookies['jwt'];
        }
        if (!token && req.headers.authorization) {
           const authHeader = req.headers.authorization;
           if (authHeader.startsWith("Bearer ")) {
             token = authHeader.substring(7, authHeader.length);
           }
        }
        return token;
      },
      ignoreExpiration: false,
      secretOrKey: 'SECRET_KEY_DEV_ONLY', // Move to env in prod
    });
  }

  async validate(payload: JwtPayload) {
    const user = await this.usersService.findById(payload.sub);
    if (!user) {
      throw new UnauthorizedException();
    }
    // Remove password hash from user object
    const { passwordHash, ...result } = user;
    return result;
  }
}
