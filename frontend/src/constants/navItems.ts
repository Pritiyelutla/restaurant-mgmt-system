import type { Permission } from "./permissions";

export const NAV_ITEMS = [
    {
        label: "Restaurants",
        path: "/restauarnts",
        permission: "VIEW_RESTAURANTS",
    },
    {
        label: "Create Restaurant",
        path: "/restaurants/create",
        permission: "CREATE_RESTAURANT",
    },
    {
        label: "Order",
        path: "/order",
        permission: "VIEW_ORDERS",
    },
    {
        label: "Payment",
        path: "/payment",
        permission: "PAYMENT",
  },
] satisfies{
  label: string;
  path: string;
  permission: Permission;
}[];