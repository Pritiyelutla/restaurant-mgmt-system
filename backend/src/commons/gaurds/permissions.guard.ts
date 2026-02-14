import {
  CanActivate,
  ExecutionContext,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Permission } from './permissions';
import { ROLE_PERMISSIONS } from './role-permissions';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {

    const isPublic = this.reflector.getAllAndOverride<boolean>(
      IS_PUBLIC_KEY,
      [
        context.getHandler(),
        context.getClass(),
      ],
    );

    if (isPublic) {
      return true;
    }
    const requiredPermission =
      this.reflector.get<Permission>(
        'permission',
        context.getHandler(),
      );

    if (!requiredPermission) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user; 

    if(!user) return false;

    const userPermissions = ROLE_PERMISSIONS[user.role] ?? [];

    return userPermissions.includes(requiredPermission);
  }
}
