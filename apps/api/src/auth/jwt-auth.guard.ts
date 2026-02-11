import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { JwtVerifierService } from './jwt-verifier.service';

type AuthenticatedRequest = Request & {
  user?: {
    sub?: string;
    email?: string;
    permissions?: string[];
    [key: string]: unknown;
  };
};

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtVerifier: JwtVerifierService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing bearer token');
    }

    const token = authHeader.slice('Bearer '.length);
    const payload = await this.jwtVerifier.verify(token);

    request.user = {
      sub: payload.sub,
      email: typeof payload.email === 'string' ? payload.email : undefined,
      permissions: Array.isArray(payload.permissions)
        ? payload.permissions.filter((value): value is string => typeof value === 'string')
        : [],
      ...payload,
    };

    return true;
  }
}
