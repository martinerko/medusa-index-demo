import multer from 'multer'

import {
  maybeApplyLinkFilter,
  unlessPath,
  validateAndTransformBody,
  validateAndTransformQuery
} from '@medusajs/framework'
import { MiddlewareRoute } from '@medusajs/medusa'
import { maybeApplyPriceListsFilter } from '@medusajs/medusa/api/admin/products/utils/index'


import {
  AdminGetCustomParams
} from './validators'

export const adminGetCustomFields = [
  'id',
  'title',
  'brand.*',
  'supplier.*',
  'subtitle',
  'status',
  'external_id',
  'description',
  'handle',
  'thumbnail',
  'collection_id',
  'type_id'
]

export const adminCustomMiddlewares: MiddlewareRoute[] = [
  {
    method: ['GET'],
    matcher: '/admin/custom',
    middlewares: [
      validateAndTransformQuery(
        AdminGetCustomParams,
        {
          defaults: adminGetCustomFields,
          isList: true
        }
      )     
    ]
  }
]
