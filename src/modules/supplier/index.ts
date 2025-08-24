import { Module } from "@medusajs/framework/utils";

import SupplierModuleService from "./service";

export const SUPPLIER_MODULE = "supplier";
export { SupplierModuleService };

export default Module(SUPPLIER_MODULE, {
  service: SupplierModuleService,
});


export type SupplierDTO = {
  id: string;
  name: string;
  handle: string;
}