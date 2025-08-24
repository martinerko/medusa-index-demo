import { model } from "@medusajs/framework/utils";

export const Brand = model.define("brand", {
  id: model.text().primaryKey(),
  name: model.text(),
});
