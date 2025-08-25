import { z } from 'zod'

import { AdminGetProductsParams } from '@medusajs/medusa/api/admin/products/validators'

export type AdminGetProductParamsType = z.infer<typeof AdminGetCustomParams>
export const AdminGetCustomParams = AdminGetProductsParams
