"use client";

import { useId, useState } from "react";
import { Tag, type Tone } from "@/components/ui/tag";
import { formatMoney, type MoneyFormat } from "@/lib/money";

type Props = {
  number: string;
  lines: { label: string; amount: number; muted?: boolean }[];
  total: number;
  methods: { id: string; label: string }[];
  defaultMethod: string;
  defaultPaid: number;
  step: number;
  money: MoneyFormat;
};

/** §6.9 Interactive invoice: payment-method toggle + "Amount paid now" slider → balance + status. */
export function InvoiceMock({ number, lines, total, methods, defaultMethod, defaultPaid, step, money }: Props) {
  const [method, setMethod] = useState(defaultMethod);
  const [paid, setPaid] = useState(defaultPaid);
  const sliderId = useId();
  const fmt = (n: number) => formatMoney(n, money);

  const status: [string, Tone] =
    paid <= 0 ? ["Unpaid", "alert"] : paid >= total ? ["Paid in full", "ok"] : ["Partially paid", "warn"];

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="label-mono">Invoice</div>
          <div className="mt-0.5 font-mono text-[15px] text-white">{number}</div>
        </div>
        <Tag tone={status[1]}>
          <span aria-live="polite">{status[0]}</span>
        </Tag>
      </div>
      <table className="inv mt-3.5">
        <caption className="sr-only">Sample invoice line items</caption>
        <tbody>
          {lines.map((l) => (
            <tr key={l.label}>
              <td className={l.muted ? "text-mute" : undefined}>{l.label}</td>
              <td className={l.amount < 0 ? "text-[var(--ok)]" : undefined}>
                {l.amount < 0 ? `−${fmt(-l.amount)}` : fmt(l.amount)}
              </td>
            </tr>
          ))}
          <tr>
            <td>Total</td>
            <td>{fmt(total)}</td>
          </tr>
        </tbody>
      </table>

      <div className="label-mono mt-3.5 mb-2.5">Payment method</div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Payment method">
        {methods.map((m) => (
          <button
            key={m.id}
            type="button"
            className="tab tab-sm"
            aria-pressed={method === m.id}
            onClick={() => setMethod(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <label htmlFor={sliderId} className="mt-5 flex items-center justify-between text-[13px] text-mute">
        <span>Amount paid now</span>
        <span className="font-mono text-white">{fmt(paid)}</span>
      </label>
      <input
        id={sliderId}
        className="range"
        type="range"
        min={0}
        max={total}
        step={step}
        value={paid}
        aria-valuetext={fmt(paid)}
        onChange={(e) => setPaid(Number(e.target.value))}
      />
      <div className="meter mt-1.5" aria-hidden>
        <i style={{ width: `${(paid / total) * 100}%` }} />
      </div>
      <div className="mt-2.5 flex items-center justify-between">
        <span className="small">Outstanding balance</span>
        <span className="font-mono text-[var(--warn)]">{fmt(total - paid)}</span>
      </div>
    </>
  );
}
