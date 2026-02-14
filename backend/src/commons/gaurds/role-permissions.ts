import type { Permission } from "./permissions";

export type Role = "ADMIN" | "MANAGER" | "MEMBER";

export const ROLE_PERMISSIONS: Record<Role, Permission[]> ={
    ADMIN: [
    'VIEW_RESTAURANTS',
    'CREATE_RESTAURANT',
    'VIEW_ORDERS',
    'PAYMENT',
  ],
  MANAGER: [
    'VIEW_RESTAURANTS',
    'VIEW_ORDERS',
  ],
  MEMBER: [
    'VIEW_RESTAURANTS',
  ],
}