import { model } from "@medusajs/framework/utils";

export const Supplier = model.define("supplier", {
  id: model.id().primaryKey(),
  handle: model.text().unique(),
  name: model.text(),
});
