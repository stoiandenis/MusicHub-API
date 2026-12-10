import { createParamDecorator, ExecutionContext } from '@nestjs/common';

// Returneaza utilizatorul logat (completat de JwtStrategy.validate in request.user)
export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
  return ctx.switchToHttp().getRequest().user;
});
