"use client";

import { useMemo, useState } from "react";
import { loanTerms } from "@/lib/site";

const currency = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

export function LoanCalculator() {
  const [amount, setAmount] = useState(5000);
  const [days, setDays] = useState(120);

  const result = useMemo(() => {
    const interest = amount * loanTerms.dailyRateFrom * days;
    const vat = interest * loanTerms.vatRate;
    return { interest, vat, total: amount + interest + vat };
  }, [amount, days]);

  return (
    <div className="calculator" aria-label="Calculadora de ejemplo de préstamo">
      <div className="calculatorControls">
        <label htmlFor="amount">
          <span>Monto</span>
          <strong>{currency.format(amount)}</strong>
        </label>
        <input
          id="amount"
          type="range"
          min="1000"
          max={loanTerms.maximumAmount}
          step="500"
          value={amount}
          onChange={(event) => setAmount(Number(event.target.value))}
        />
        <div className="rangeEnds"><span>$1,000</span><span>$40,000</span></div>

        <label htmlFor="days">
          <span>Plazo</span>
          <strong>{days} días</strong>
        </label>
        <input
          id="days"
          type="range"
          min={loanTerms.minimumTerm}
          max={loanTerms.maximumTerm}
          step="1"
          value={days}
          onChange={(event) => setDays(Number(event.target.value))}
        />
        <div className="rangeEnds"><span>91 días</span><span>360 días</span></div>
      </div>
      <div className="calculatorResult">
        <span className="resultLabel">Ejemplo de pago total</span>
        <strong className="resultTotal">{currency.format(result.total)}</strong>
        <dl>
          <div><dt>Monto recibido</dt><dd>{currency.format(amount)}</dd></div>
          <div><dt>Interés estimado</dt><dd>{currency.format(result.interest)}</dd></div>
          <div><dt>IVA sobre intereses</dt><dd>{currency.format(result.vat)}</dd></div>
          <div><dt>Comisión por apertura</dt><dd>$0</dd></div>
        </dl>
        <p>
          Cálculo informativo con tasa diaria de 0.09%. La tasa y el total aplicables se muestran en la app antes de aceptar.
        </p>
      </div>
    </div>
  );
}
