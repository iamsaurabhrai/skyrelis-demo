import { Injectable, UnauthorizedException } from '@nestjs/common';
import { createRemoteJWKSet, jwtVerify, JWTVerifyResult } from 'jose';

@Injectable()
export class JwtVerifierService {
  private readonly issuer = `https://${process.env.AUTH0_DOMAIN}/`;
  private readonly audience = process.env.AUTH0_AUDIENCE ?? '';
  private readonly jwks = createRemoteJWKSet(new URL(`${this.issuer}.well-known/jwks.json`));

  async verify(token: string): Promise<JWTVerifyResult['payload']> {
    try {
      const { payload } = await jwtVerify(token, this.jwks, {
        issuer: this.issuer,
        audience: this.audience,
      });

      return payload;
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
