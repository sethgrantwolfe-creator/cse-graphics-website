export type ProductCategory = "banner" | "rigid" | "tradeshow";
export type MaterialGrade = "standard" | "premium";

const PRICE_PER_SQFT: Record<
  ProductCategory,
  Record<MaterialGrade, number>
> = {
  banner: { standard: 3.5, premium: 5.25 },
  rigid: { standard: 6.0, premium: 8.5 },
  tradeshow: { standard: 9.0, premium: 13.0 },
};

export function getMerchandiseSubtotal(input: {
  category: ProductCategory;
  material: MaterialGrade;
  widthFt: number;
  heightFt: number;
  quantity: number;
}) {
  const width = Math.max(0.1, input.widthFt);
  const height = Math.max(0.1, input.heightFt);
  const qty = Math.max(1, input.quantity);
  const sqft = width * height;
  const rate = PRICE_PER_SQFT[input.category][input.material] ?? 4;
  return Math.max(0, sqft * rate * qty);
}

export function getShippingCategory(category: ProductCategory) {
  if (category === "rigid") return "rigidSigns";
  if (category === "tradeshow") return "tradeShow";
  return "banner";
}
