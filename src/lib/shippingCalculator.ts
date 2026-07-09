export const SHIPPING_METHODS = [
  {
    id: "rush",
    label: "Rush",
    productionDays: 0,
    shipDaysMin: 1,
    shipDaysMax: 2,
    rateMultiplier: 2.85,
    productionRushFee: 95,
  },
  {
    id: "priority",
    label: "Priority",
    productionDays: 1,
    shipDaysMin: 2,
    shipDaysMax: 3,
    rateMultiplier: 2.25,
    productionRushFee: 55,
  },
  {
    id: "express",
    label: "Express",
    productionDays: 2,
    shipDaysMin: 3,
    shipDaysMax: 4,
    rateMultiplier: 1.75,
    productionRushFee: 35,
  },
  {
    id: "standard",
    label: "Standard",
    productionDays: 3,
    shipDaysMin: 5,
    shipDaysMax: 6,
    rateMultiplier: 1.25,
    productionRushFee: 0,
  },
  {
    id: "economy_ground",
    label: "Economy Ground",
    productionDays: 5,
    shipDaysMin: 6,
    shipDaysMax: 10,
    rateMultiplier: 1.0,
    productionRushFee: 0,
    freeOverMerchandise: 150,
  },
  {
    id: "freight",
    label: "Freight (LTL)",
    productionDays: 5,
    shipDaysMin: 7,
    shipDaysMax: 14,
    rateMultiplier: 1.0,
    productionRushFee: 0,
    freightOnly: true,
  },
] as const;

export type ShippingQuote = {
  id: string;
  label: string;
  cost: number;
  deliveryLabel: string;
  note: string;
};

const REMOTE_ZIP_PREFIXES = new Set([
  "967",
  "968",
  "995",
  "996",
  "997",
  "998",
  "999",
]);

const ZONE_BASE_RATES: Record<number, number> = {
  2: 12.95,
  3: 14.95,
  4: 16.95,
  5: 18.95,
  6: 21.95,
  7: 24.95,
  8: 27.95,
};

const ZONE_BY_FIRST_DIGIT: Record<number, number> = {
  0: 8,
  1: 7,
  2: 6,
  3: 5,
  4: 5,
  5: 4,
  6: 4,
  7: 3,
  8: 2,
  9: 3,
};

function formatDeliveryEstimate(
  productionDays: number,
  shipMin: number,
  shipMax: number,
) {
  return `${productionDays + shipMin}–${productionDays + shipMax} business days`;
}

export function normalizeZipCode(zipCode: string) {
  return String(zipCode || "")
    .replace(/\D/g, "")
    .slice(0, 5);
}

export function getShippingZone(zipCode: string) {
  const cleaned = normalizeZipCode(zipCode);
  if (cleaned.length !== 5) return null;
  if (REMOTE_ZIP_PREFIXES.has(cleaned.slice(0, 3))) return 8;
  const firstDigit = parseInt(cleaned[0], 10);
  return ZONE_BY_FIRST_DIGIT[firstDigit] ?? 5;
}

function estimateShipWeightLbs(input: {
  sqftPerUnit: number;
  quantity: number;
  category: string;
  isTradeShowProduct: boolean;
}) {
  const qty = Math.max(1, Number(input.quantity) || 1);
  const sqft = Math.max(1, Number(input.sqftPerUnit) || 1);
  if (input.isTradeShowProduct) return (48 + sqft * 0.85) * qty;
  if (input.category === "rigidSigns") return Math.max(12, sqft * 1.15 * qty);
  if (input.category === "tradeShow") return Math.max(35, sqft * 0.75 * qty);
  return Math.max(8, sqft * 0.18 * qty);
}

function requiresFreightShipping(input: {
  widthFt: number;
  heightFt: number;
  totalSqFt: number;
  quantity: number;
  category: string;
  isTradeShowProduct: boolean;
}) {
  const widthIn = input.widthFt * 12;
  const heightIn = input.heightFt * 12;
  const longest = Math.max(widthIn, heightIn);
  const shortest = Math.min(widthIn, heightIn);
  if (longest > 94 && shortest > 94) return true;
  if (input.totalSqFt > 1500 || input.quantity >= 100) return true;
  if (input.category === "rigidSigns" && (input.widthFt > 8 || input.heightFt > 8))
    return true;
  if (input.isTradeShowProduct && input.widthFt >= 10) return true;
  return false;
}

function baseParcelRate(input: {
  zone: number;
  weightLbs: number;
  longestSideIn: number;
}) {
  let rate = ZONE_BASE_RATES[input.zone] ?? 18.95;
  const weightTier = Math.ceil(Math.max(input.weightLbs, 1) / 10);
  rate += Math.max(0, weightTier - 1) * 4.5;
  if (input.longestSideIn > 60) rate += 18;
  if (input.longestSideIn > 84) rate += 22;
  rate += 4.95;
  return rate;
}

function calculateFreightRate(input: {
  zone: number;
  weightLbs: number;
  isResidential: boolean;
}) {
  let rate = 185 + Math.max(0, input.weightLbs - 150) * 0.65;
  rate += Math.max(0, input.zone - 2) * 12;
  if (input.isResidential) rate += 150;
  return rate;
}

export function buildShippingQuotes(input: {
  zipCode: string;
  merchandiseSubtotal: number;
  widthFt: number;
  heightFt: number;
  sqftPerUnit: number;
  quantity: number;
  category: string;
  isTradeShowProduct: boolean;
  isResidential: boolean;
}) {
  const zone = getShippingZone(input.zipCode);
  if (!zone) {
    return {
      valid: false as const,
      error: "Enter a valid 5-digit US zip code.",
      quotes: [] as ShippingQuote[],
    };
  }

  const qty = Math.max(1, Number(input.quantity) || 1);
  const totalSqFt = input.sqftPerUnit * qty;
  const weightLbs = estimateShipWeightLbs({
    sqftPerUnit: input.sqftPerUnit,
    quantity: qty,
    category: input.category,
    isTradeShowProduct: input.isTradeShowProduct,
  });
  const longestSideIn = Math.max(input.widthFt, input.heightFt) * 12;
  const freightRequired = requiresFreightShipping({
    widthFt: input.widthFt,
    heightFt: input.heightFt,
    totalSqFt,
    quantity: qty,
    category: input.category,
    isTradeShowProduct: input.isTradeShowProduct,
  });

  const quotes = SHIPPING_METHODS.map((method) => {
    const freightOnly = "freightOnly" in method && method.freightOnly;
    if (freightOnly && !freightRequired) return null;
    if (!freightOnly && freightRequired) return null;

    let cost: number;
    if (method.id === "freight") {
      cost = calculateFreightRate({
        zone,
        weightLbs,
        isResidential: input.isResidential,
      });
    } else {
      cost =
        baseParcelRate({ zone, weightLbs, longestSideIn }) *
          method.rateMultiplier +
        method.productionRushFee;
      if (
        method.id === "economy_ground" &&
        "freeOverMerchandise" in method &&
        input.merchandiseSubtotal >= (method.freeOverMerchandise ?? Infinity) &&
        !freightRequired
      ) {
        cost = 0;
      }
    }

    const roundedCost = Math.round(cost * 100) / 100;
    return {
      id: method.id,
      label: method.label,
      cost: roundedCost,
      deliveryLabel: formatDeliveryEstimate(
        method.productionDays,
        method.shipDaysMin,
        method.shipDaysMax,
      ),
      note:
        method.id === "economy_ground" && roundedCost === 0
          ? "Free on orders over $150"
          : method.id === "freight" && input.isResidential
            ? "Includes residential surcharge"
            : "",
    };
  }).filter(Boolean) as ShippingQuote[];

  return {
    valid: true as const,
    zone,
    weightLbs: Math.round(weightLbs * 10) / 10,
    freightRequired,
    quotes,
  };
}

export function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function calculateOrderTotals(
  merchandiseSubtotal: number,
  shippingCost: number,
) {
  const taxableAmount = merchandiseSubtotal + shippingCost;
  const salesTax = taxableAmount * 0.08;
  const processingFee = (taxableAmount + salesTax) * 0.0145 + 0.15;
  const grandTotal = taxableAmount + salesTax + processingFee;

  return { merchandiseSubtotal, shippingCost, salesTax, processingFee, grandTotal };
}
