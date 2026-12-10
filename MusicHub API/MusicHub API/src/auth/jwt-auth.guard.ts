import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Guard: cere un JWT valid, altfel raspunde 401 Unauthorized
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
