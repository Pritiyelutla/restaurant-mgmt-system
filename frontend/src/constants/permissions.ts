export type Permission =
  | "VIEW_RESTAURANTS"
  | "CREATE_RESTAURANT"
  | "VIEW_ORDERS"
  | "PAYMENT";

export const ROLE_PERMISSIONS: Record<string, Permission[]> = {
    ADMIN : [
        "VIEW_RESTAURANTS",
        "CREATE_RESTAURANT",
        "VIEW_ORDERS",
        "PAYMENT",
    ],
    MANAGER: [
        "VIEW_RESTAURANTS",
        "VIEW_ORDERS",
    ],
    MEMBER: [
        "VIEW_RESTAURANTS",
    ],
};