"use client";

import React, { useState } from "react";

type Result = {
  netRevenue: number;
  grossProfit: number;
  netProfit: number;
  netMargin: number; // percent (e.g., 12.34)
  breakEvenROAS: number;
  breakEvenCPA: number;
  stress10: number;
  stress20: number;
  stress30: number;
};

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const pct = new Intl.NumberFormat("en-US", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export default function Home() {
  const [result, setResult] = useState<Result | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const getNum = (name: string) =>
      parseFloat((form.elements.namedItem(name) as HTMLInputElement).value);

    const grossRevenue = getNum("grossRevenue");
    const returnsAmount = getNum("returns");
    const cogsAmount = getNum("cogs");
    const shippingAmount = getNum("shipping");
    const paymentFeesAmount = getNum("fees");
    const adSpend = getNum("adSpend");
    const agencyFee = getNum("agencyFee");
    const orders = getNum("orders");

    const netRevenue = grossRevenue - returnsAmount;

    if (!isFinite(netRevenue) || netRevenue <= 0) {
      setResult(null);
      alert("Net Revenue must be > 0 (Gross Revenue - Returns).");
      return;
    }

    const grossProfit =
      netRevenue - cogsAmount - shippingAmount - paymentFeesAmount;

    const netProfit = grossProfit - adSpend - agencyFee;
    const netMargin = (netProfit / netRevenue) * 100;

    const breakEvenAdSpend = grossProfit - agencyFee;

    const breakEvenROAS =
      breakEvenAdSpend > 0 ? netRevenue / breakEvenAdSpend : Number.POSITIVE_INFINITY;

    const breakEvenCPA =
      orders > 0 && breakEvenAdSpend > 0
        ? breakEvenAdSpend / orders
        : Number.POSITIVE_INFINITY;

    const stress10 = grossProfit - adSpend * 1.1 - agencyFee;
    const stress20 = grossProfit - adSpend * 1.2 - agencyFee;
    const stress30 = grossProfit - adSpend * 1.3 - agencyFee;

    setResult({
      netRevenue,
      grossProfit,
      netProfit,
      netMargin,
      breakEvenROAS,
      breakEvenCPA,
      stress10,
      stress20,
      stress30,
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Agency Profit Calculator
          </h1>
          <p className="mt-2 text-gray-600">
            Fast profitability + break-even check per client-month (manual inputs for v0.1).
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Form card */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Inputs</h2>
            <p className="mt-1 text-sm text-gray-600">Enter monthly totals.</p>

            <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
              <div className="grid grid-cols-2 gap-3">
                <input
                  name="grossRevenue"
                  placeholder="Gross Revenue"
                  type="number"
                  step="0.01"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black/10"
                />
                <input
                  name="returns"
                  placeholder="Returns"
                  type="number"
                  step="0.01"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black/10"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  name="cogs"
                  placeholder="COGS"
                  type="number"
                  step="0.01"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black/10"
                />
                <input
                  name="shipping"
                  placeholder="Shipping"
                  type="number"
                  step="0.01"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black/10"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  name="fees"
                  placeholder="Payment Fees"
                  type="number"
                  step="0.01"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black/10"
                />
                <input
                  name="adSpend"
                  placeholder="Ad Spend"
                  type="number"
                  step="0.01"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black/10"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  name="agencyFee"
                  placeholder="Agency Fee"
                  type="number"
                  step="0.01"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black/10"
                />
                <input
                  name="orders"
                  placeholder="Orders"
                  type="number"
                  step="1"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black/10"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center rounded-xl bg-black px-4 py-2.5 font-semibold text-white shadow-sm hover:bg-black/90"
              >
                Calculate
              </button>
            </form>
          </div>

          {/* Results card */}
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Results</h2>
            <p className="mt-1 text-sm text-gray-600">
              True profitability + break-even thresholds.
            </p>

            {!result ? (
              <div className="mt-6 rounded-xl border border-dashed border-gray-200 p-6 text-sm text-gray-600">
                Enter inputs and click <span className="font-semibold">Calculate</span>.
              </div>
            ) : (
              <div className="mt-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <Metric label="Net Revenue" value={usd.format(result.netRevenue)} />
                  <Metric label="Gross Profit" value={usd.format(result.grossProfit)} />
                  <Metric label="Net Profit" value={usd.format(result.netProfit)} />
                  <Metric label="Net Margin" value={pct.format(result.netMargin / 100)} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Metric
                    label="Break-even ROAS"
                    value={
                      Number.isFinite(result.breakEvenROAS)
                        ? result.breakEvenROAS.toFixed(2)
                        : "N/A"
                    }
                  />
                  <Metric
                    label="Break-even CPA"
                    value={
                      Number.isFinite(result.breakEvenCPA)
                        ? usd.format(result.breakEvenCPA)
                        : "N/A"
                    }
                  />
                </div>

                <div className="rounded-xl bg-gray-50 p-4 ring-1 ring-gray-100">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Scaling Risk</h3>
                    <span className="text-xs text-gray-500">Ad Spend ↑</span>
                  </div>
                  <div className="mt-3 space-y-2 text-sm">
                    <RiskRow label="+10% CPA" value={usd.format(result.stress10)} />
                    <RiskRow label="+20% CPA" value={usd.format(result.stress20)} />
                    <RiskRow label="+30% CPA" value={usd.format(result.stress30)} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <p className="mt-8 text-xs text-gray-500">
          v0.1 — manual inputs. Next: CSV upload + PDF export.
        </p>
      </div>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white p-4 ring-1 ring-gray-100">
      <div className="text-xs font-medium text-gray-500">{label}</div>
      <div className="mt-1 text-lg font-semibold text-gray-900">{value}</div>
    </div>
  );
}

function RiskRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 ring-1 ring-gray-100">
      <div className="text-gray-600">{label}</div>
      <div className="font-semibold text-gray-900">{value}</div>
    </div>
  );
}