import { defineLink } from '@medusajs/framework/utils'
import ProductModule from '@medusajs/medusa/product'

import SupplierModule from '../modules/supplier'

// one product can be offered by many suppliers
export default defineLink(
    {
        linkable: SupplierModule.linkable.supplier,
        filterable: ['id']
    }, 
    {
        linkable: ProductModule.linkable.product,
        isList: true
    }
)