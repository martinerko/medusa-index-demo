import { defineMiddlewares, MiddlewareRoute } from "@medusajs/framework";
import { adminCustomMiddlewares } from "./admin/custom/middlewares";

export default defineMiddlewares({
    routes: [
        ...adminCustomMiddlewares
    ]
})
