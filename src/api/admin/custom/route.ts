import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { IndexQueryInput } from "@medusajs/framework/types";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";

export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
) {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const logger = req.scope.resolve(ContainerRegistrationKeys.LOGGER)


  const filters:  IndexQueryInput<"product">['filters'] = {
    // works
    // title: "Medusa T-Shirt", 
    
    // works
    // title: { 
    //   $like: '%Medusa%' 
    // },

    // works
    // title: { 
    //   $ilike: '%Medusa%' 
    // },

    // DOES NOT WORK
    title: { 
      $ilike: '%MEDUSA%' 
    },
  }

  logger.info(JSON.stringify(filters, null, 2))

  const { data: sellerProducts, metadata } = await query.index({
    entity: 'product',
    fields: req.queryConfig.fields,
    filters: {
      ...filters
    },
    pagination: req.queryConfig.pagination
  })
  logger.info(JSON.stringify(req.queryConfig, null, 2))
  res.json({
    products: sellerProducts,
    count: metadata!.estimate_count,
    offset: metadata!.skip,
    limit: metadata!.take
  })
}
