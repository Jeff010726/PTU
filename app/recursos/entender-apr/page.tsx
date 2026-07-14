import type { Metadata } from "next";
import Link from "next/link";
import { ResourceArticle } from "@/components/resource-article";

export const metadata: Metadata = { title: "Cómo entender APR, tasa diaria e IVA" };

export default function AprGuidePage() {
  return (
    <ResourceArticle category="Costos del crédito" title="APR, tasa diaria e IVA: cómo leer el costo de un préstamo" intro="Las tasas describen partes distintas del costo. Para comparar bien necesitas verlas junto al monto, plazo y total a pagar." readTime="6 min">
      <h2>Empieza por el total, no por una sola cifra</h2>
      <p>Una tasa diaria pequeña puede acumularse durante muchos días. Antes de aceptar, identifica cuánto recibes y cuánto devolverás en total. Esa diferencia incluye intereses, impuestos y cualquier comisión aplicable.</p>

      <h2>¿Qué significa la tasa diaria?</h2>
      <p>Es el porcentaje aplicado por día al monto correspondiente. En el ejemplo de PuntoUno, una tasa diaria de 0.09% sobre $5,000 durante 120 días genera $540 de interés simple.</p>
      <div className="articleFormula"><span>$5,000</span><b>×</b><span>0.09%</span><b>×</b><span>120 días</span><b>=</b><strong>$540</strong></div>

      <h2>¿Qué es el APR?</h2>
      <p>El APR expresa el costo del crédito en términos anuales y ayuda a comparar productos con plazos distintos. No significa necesariamente que mantendrás el préstamo durante un año; es una medida de comparación.</p>

      <h2>¿Dónde entra el IVA?</h2>
      <p>En el ejemplo informado, el IVA de 16% se aplica sobre los intereses. Para $540 de interés, el IVA redondeado es $86. Por eso el total del ejemplo es $5,626.</p>

      <h2>Lista rápida antes de aceptar</h2>
      <ul><li>Monto que realmente recibirás.</li><li>Duración exacta del préstamo.</li><li>Intereses totales.</li><li>IVA y otras comisiones.</li><li>Fechas y monto de cada pago.</li><li>Total a pagar.</li></ul>
      <p><Link className="textLink" href="/legal/costos">Consulta los rangos de PuntoUno</Link></p>
    </ResourceArticle>
  );
}
