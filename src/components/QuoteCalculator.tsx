"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  getMerchandiseSubtotal,
  getShippingCategory,
  type MaterialGrade,
  type ProductCategory,
} from "@/lib/pricingCalculator";
import {
  SHIPPING_METHODS,
  buildShippingQuotes,
  calculateOrderTotals,
  formatPrice,
  normalizeZipCode,
  type ShippingQuote,
} from "@/lib/shippingCalculator";

type FulfillmentMode = "shipping" | "pickup";

const inputClass =
  "w-full rounded-sm border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition-colors focus:border-accent";

export function QuoteCalculator() {
  const [category, setCategory] = useState<ProductCategory>("banner");
  const [material, setMaterial] = useState<MaterialGrade>("standard");
  const [widthFt, setWidthFt] = useState("4");
  const [heightFt, setHeightFt] = useState("8");
  const [quantity, setQuantity] = useState("1");
  const [zip, setZip] = useState("");
  const [isResidential, setIsResidential] = useState(false);
  const [fulfillmentMode, setFulfillmentMode] =
    useState<FulfillmentMode>("shipping");
  const [quotes, setQuotes] = useState<ShippingQuote[]>([]);
  const [selectedMethodId, setSelectedMethodId] = useState("");
  const [shippingError, setShippingError] = useState("");
  const [totalsApplied, setTotalsApplied] = useState(false);
  const [manifest, setManifest] = useState<ReturnType<
    typeof calculateOrderTotals
  > | null>(null);

  const width = Math.max(0.1, parseFloat(widthFt) || 0);
  const height = Math.max(0.1, parseFloat(heightFt) || 0);
  const qty = Math.max(1, parseInt(quantity, 10) || 1);

  const merchandiseSubtotal = useMemo(
    () =>
      getMerchandiseSubtotal({
        category,
        material,
        widthFt: width,
        heightFt: height,
        quantity: qty,
      }),
    [category, material, width, height, qty],
  );

  const selectedShippingCost =
    fulfillmentMode === "pickup"
      ? 0
      : (quotes.find((q) => q.id === selectedMethodId)?.cost ?? 0);

  function resetTotals() {
    setTotalsApplied(false);
    setManifest(null);
  }

  function resetShipping() {
    setQuotes([]);
    setSelectedMethodId("");
    resetTotals();
  }

  function runShippingCalculation() {
    const cleanedZip = normalizeZipCode(zip);
    if (cleanedZip.length !== 5) {
      setShippingError("Enter a valid 5-digit US zip code.");
      resetShipping();
      return;
    }

    setShippingError("");
    const result = buildShippingQuotes({
      zipCode: cleanedZip,
      merchandiseSubtotal,
      widthFt: width,
      heightFt: height,
      sqftPerUnit: width * height,
      quantity: qty,
      category: getShippingCategory(category),
      isTradeShowProduct: category === "tradeshow",
      isResidential,
    });

    if (!result.valid) {
      setShippingError(result.error);
      resetShipping();
      return;
    }

    setQuotes(result.quotes);
    const defaultQuote =
      result.quotes.find((q) => q.id === "economy_ground") ?? result.quotes[0];
    setSelectedMethodId(defaultQuote?.id ?? "");
    resetTotals();
  }

  function applyTotals() {
    const totals = calculateOrderTotals(
      merchandiseSubtotal,
      selectedShippingCost,
    );
    setManifest(totals);
    setTotalsApplied(true);
  }

  const canUpdateTotal =
    !totalsApplied &&
    (fulfillmentMode === "pickup" ||
      (selectedMethodId !== "" && quotes.length > 0));

  return (
    <section
      id="quote-calculator"
      className="border-t border-border bg-navy py-24 text-white lg:py-32"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-accent">
          Get A Number Fast
        </p>
        <h2 className="font-[family-name:var(--font-oswald)] text-4xl font-bold uppercase tracking-tight lg:text-5xl">
          Instant Signage Quote Calculator
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-white/70">
          Ballpark your project cost and shipping in under a minute. Final
          pricing is always confirmed by a CSE project manager before production.
        </p>

        <div className="mt-10 rounded-sm border border-white/15 bg-white/[0.03] p-6 md:p-8">
          <div className="mb-8">
            <StepLabel number="1" title="Project Details" />
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Category" htmlFor="calcCategory">
                <select
                  id="calcCategory"
                  className={inputClass}
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value as ProductCategory);
                    resetShipping();
                  }}
                >
                  <option className="bg-navy" value="banner">
                    Vinyl Banner
                  </option>
                  <option className="bg-navy" value="rigid">
                    Rigid Sign (Coroplast / Aluminum)
                  </option>
                  <option className="bg-navy" value="tradeshow">
                    Trade Show Display
                  </option>
                </select>
              </Field>
              <Field label="Material Grade" htmlFor="calcMaterial">
                <select
                  id="calcMaterial"
                  className={inputClass}
                  value={material}
                  onChange={(e) => {
                    setMaterial(e.target.value as MaterialGrade);
                    resetShipping();
                  }}
                >
                  <option className="bg-navy" value="standard">
                    Standard
                  </option>
                  <option className="bg-navy" value="premium">
                    Premium / Broadcast-Grade
                  </option>
                </select>
              </Field>
              <Field label="Width (ft)" htmlFor="calcWidth">
                <input
                  id="calcWidth"
                  type="number"
                  min="1"
                  step="0.5"
                  className={inputClass}
                  value={widthFt}
                  onChange={(e) => {
                    setWidthFt(e.target.value);
                    resetShipping();
                  }}
                />
              </Field>
              <Field label="Height (ft)" htmlFor="calcHeight">
                <input
                  id="calcHeight"
                  type="number"
                  min="1"
                  step="0.5"
                  className={inputClass}
                  value={heightFt}
                  onChange={(e) => {
                    setHeightFt(e.target.value);
                    resetShipping();
                  }}
                />
              </Field>
              <Field label="Quantity" htmlFor="calcQuantity">
                <input
                  id="calcQuantity"
                  type="number"
                  min="1"
                  step="1"
                  className={inputClass}
                  value={quantity}
                  onChange={(e) => {
                    setQuantity(e.target.value);
                    resetShipping();
                  }}
                />
              </Field>
            </div>
          </div>

          <div className="mb-8 border-t border-white/10 pt-8">
            <StepLabel number="2" title="Shipping / Pick Up" />
            <div className="mt-4 grid grid-cols-2 gap-2">
              <FulfillmentButton
                active={fulfillmentMode === "shipping"}
                onClick={() => {
                  setFulfillmentMode("shipping");
                  resetTotals();
                }}
              >
                Shipping
              </FulfillmentButton>
              <FulfillmentButton
                active={fulfillmentMode === "pickup"}
                onClick={() => {
                  setFulfillmentMode("pickup");
                  setSelectedMethodId("factory_pickup");
                  resetTotals();
                }}
              >
                Factory Pick Up
              </FulfillmentButton>
            </div>

            {fulfillmentMode === "shipping" ? (
              <div className="mt-4 space-y-3">
                <div className="grid items-end gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <Field label="Zip Code" htmlFor="calcZip">
                      <input
                        id="calcZip"
                        type="text"
                        inputMode="numeric"
                        maxLength={5}
                        placeholder="e.g. 35244"
                        className={inputClass}
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                      />
                    </Field>
                  </div>
                  <button
                    type="button"
                    onClick={runShippingCalculation}
                    className="bg-accent px-4 py-2.5 text-xs font-medium uppercase tracking-widest text-white transition-colors hover:bg-accent-hover"
                  >
                    Calculate
                  </button>
                </div>
                <label className="flex items-start gap-2 text-xs text-white/70">
                  <input
                    type="checkbox"
                    checked={isResidential}
                    onChange={(e) => setIsResidential(e.target.checked)}
                    className="mt-0.5"
                  />
                  Residential freight delivery address (adds a surcharge on
                  Freight orders)
                </label>
                {shippingError ? (
                  <p className="text-xs font-medium text-accent">
                    {shippingError}
                  </p>
                ) : null}
                <div className="overflow-x-auto rounded-sm border border-white/15">
                  <table className="min-w-full text-left text-xs">
                    <thead className="bg-white/10 text-white">
                      <tr>
                        <th className="px-3 py-2 font-bold uppercase tracking-wide">
                          Method
                        </th>
                        <th className="px-3 py-2 font-bold uppercase tracking-wide">
                          Delivered By
                        </th>
                        <th className="px-3 py-2 text-right font-bold uppercase tracking-wide">
                          Cost
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-white/80">
                      {(quotes.length ? quotes : placeholderRows()).map(
                        (row) => (
                          <tr key={row.id} className="hover:bg-white/5">
                            <td className="px-3 py-2">
                              {quotes.length ? (
                                <label className="flex cursor-pointer items-center gap-2">
                                  <input
                                    type="radio"
                                    name="calcShipMethod"
                                    checked={selectedMethodId === row.id}
                                    onChange={() => {
                                      setSelectedMethodId(row.id);
                                      resetTotals();
                                    }}
                                    className="accent-accent"
                                  />
                                  <span className="font-semibold text-white">
                                    {row.label}
                                  </span>
                                </label>
                              ) : (
                                <span className="font-semibold text-white">
                                  {row.label}
                                </span>
                              )}
                              {"note" in row && row.note ? (
                                <p className="ml-5 mt-0.5 text-[10px] font-bold text-accent">
                                  {row.note}
                                </p>
                              ) : null}
                            </td>
                            <td className="px-3 py-2">
                              {"deliveryLabel" in row
                                ? row.deliveryLabel
                                : ""}
                            </td>
                            <td className="px-3 py-2 text-right font-semibold text-white">
                              {"cost" in row && typeof row.cost === "number"
                                ? formatPrice(row.cost)
                                : "$--.--"}
                            </td>
                          </tr>
                        ),
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="mt-4 text-xs leading-relaxed text-white/70">
                <p className="mb-1 font-bold text-white">
                  Factory Pick Up — CSE Graphics Production Facility
                </p>
                <p>
                  Orders ready in 3–5 business days. Photo ID required at
                  pickup. No shipping charges apply.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-white/10 pt-8">
            <StepLabel number="3" title="Estimated Total" />
            <button
              type="button"
              disabled={!canUpdateTotal}
              onClick={applyTotals}
              className="mb-6 mt-4 w-full bg-accent px-4 py-3.5 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
            >
              Update Total Price
            </button>

            <div className="space-y-2 text-sm text-white/70">
              <ManifestRow
                label="Merchandise Subtotal"
                value={
                  manifest ? formatPrice(manifest.merchandiseSubtotal) : "—"
                }
              />
              <ManifestRow
                label="Shipping & Handling"
                value={manifest ? formatPrice(manifest.shippingCost) : "—"}
              />
              <ManifestRow
                label="Estimated Sales Tax (8%)"
                value={manifest ? formatPrice(manifest.salesTax) : "—"}
              />
              <ManifestRow
                label="Processing Fee"
                value={manifest ? formatPrice(manifest.processingFee) : "—"}
              />
            </div>

            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="mb-1 text-xs font-bold uppercase tracking-widest text-white/60">
                Estimated Grand Total
              </p>
              <p className="font-[family-name:var(--font-oswald)] text-4xl font-bold">
                {manifest ? formatPrice(manifest.grandTotal) : "—"}
              </p>
            </div>

            <Link
              href="#contact"
              className="mt-6 block bg-accent px-9 py-4 text-center text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-accent-hover"
            >
              Submit This Quote Request
            </Link>
            <p className="mt-3 text-center text-[11px] text-white/40">
              Estimate only. A CSE project manager will confirm final pricing
              and production timeline.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function placeholderRows() {
  return SHIPPING_METHODS.map((method) => ({
    id: method.id,
    label: method.label,
    note: "",
  }));
}

function StepLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white">
        {number}
      </span>
      <span className="text-xs font-bold uppercase tracking-widest">
        {title}
      </span>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1 block text-xs font-medium uppercase tracking-widest text-white/60"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function FulfillmentButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-sm border px-3 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors ${
        active
          ? "border-accent bg-accent/20 text-white"
          : "border-white/15 bg-white/5 text-white/60"
      }`}
    >
      {children}
    </button>
  );
}

function ManifestRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span>{label}</span>
      <span className="text-white">{value}</span>
    </div>
  );
}
