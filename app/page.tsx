import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BanknoteArrowDown,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  Fingerprint,
  Landmark,
  LockKeyhole,
  MessageCircleMore,
  Phone,
  ReceiptText,
  Scale,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { FaqList } from "@/components/faq-list";
import { LoanCalculator } from "@/components/loan-calculator";
import { PhonePreview } from "@/components/phone-preview";
import { StoreButtons } from "@/components/store-buttons";
import { resources } from "@/lib/resources";
import { siteConfig } from "@/lib/site";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Préstamo personal claro y 100% digital",
  description:
    "Conoce PuntoUno: préstamo personal desde tu celular, hasta $40,000 MXN, sin comisión de apertura y con costos visibles antes de aceptar.",
};

const commitments = [
  {
    number: "01",
    title: "Conoces el costo antes de decidir",
    text: "La app muestra monto, plazo, tasa, intereses, IVA y total a pagar antes de que confirmes.",
  },
  {
    number: "02",
    title: "No cobramos comisión de apertura",
    text: "La comisión por apertura es de $0. Nunca debes pagar por descargar o activar PuntoUno.",
  },
  {
    number: "03",
    title: "La solicitud no garantiza aprobación",
    text: "Cada solicitud pasa por una evaluación. No prometemos aprobación ni un monto específico.",
  },
  {
    number: "04",
    title: "Tienes canales oficiales de atención",
    text: "Publicamos teléfono, horario y domicilio para que puedas verificar con quién estás tratando.",
  },
];

const process = [
  { icon: Smartphone, title: "Crea tu cuenta", text: "Regístrate con tu número celular y valida tu acceso." },
  { icon: Fingerprint, title: "Confirma tu identidad", text: "Ten a la mano tu INE vigente y tus datos personales." },
  { icon: ReceiptText, title: "Revisa tu opción", text: "Elige monto y plazo; verifica costos, fechas y total." },
  { icon: Landmark, title: "Recibe y administra", text: "Si se aprueba, el depósito llega a la cuenta registrada." },
];

const responsiblePoints = [
  "Solicita únicamente lo que puedas integrar a tu presupuesto.",
  "Compara el total a pagar, no solo la tasa diaria.",
  "Lee la carátula y el contrato antes de aceptar.",
  "Conserva comprobantes y paga mediante las instrucciones de la app.",
];

export default function HomePage() {
  return (
    <>
      <section className="trustHero">
        <Image
          src={assetPath("/images/hero-banner-v2.jpg")}
          alt="Mujer atendiendo una llamada mientras trabaja desde casa"
          fill
          priority
          sizes="100vw"
          className="trustHeroImage"
        />
        <div className="trustHeroShade" />
        <div className="container trustHeroContent">
          <span className="trustHeroEyebrow">Préstamo personal desde tu celular</span>
          <h1>PuntoUno</h1>
          <p className="trustHeroStatement">Dinero para resolver hoy, con la información para decidir bien.</p>
          <p className="trustHeroCopy">
            Solicita hasta <strong>$40,000 MXN</strong>. Sin filas, sin comisión de apertura y con el costo completo visible antes de aceptar.
          </p>
          <StoreButtons inverse />
          <div className="trustHeroAssurance"><ShieldCheck aria-hidden="true" /> Solicitud sujeta a evaluación. Nunca cobramos por descargar la app.</div>
        </div>
      </section>

      <section className="trustFacts" aria-label="Condiciones principales del préstamo">
        <div className="container trustFactsGrid">
          <div><span>Monto disponible</span><strong>Hasta $40,000</strong><small>MXN</small></div>
          <div><span>Plazo</span><strong>91 a 360</strong><small>días</small></div>
          <div><span>Tasa diaria</span><strong>Desde 0.09%</strong><small>según evaluación</small></div>
          <div><span>Comisión de apertura</span><strong>$0</strong><small>sin pago previo</small></div>
        </div>
      </section>

      <section className="trustSection trustIntroSection">
        <div className="container trustIntroGrid">
          <div>
            <span className="eyebrow">Crédito con información completa</span>
            <h2>La confianza empieza por decir las cosas como son.</h2>
          </div>
          <div className="trustIntroCopy">
            <p>
              Un préstamo puede ayudarte a cubrir una necesidad concreta, pero también crea una obligación de pago. Por eso PuntoUno explica las condiciones antes de contratar y mantiene visibles sus canales de atención.
            </p>
            <Link className="textLink" href="/nosotros">Conoce nuestro compromiso <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="container commitmentList">
          {commitments.map((item) => (
            <article className="commitmentRow" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <CheckCircle2 aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="trustSection realLifeSection">
        <div className="container realLifeHeading">
          <span className="eyebrow">Para situaciones reales</span>
          <h2>Hay gastos que no siempre esperan.</h2>
          <p>PuntoUno está diseñado para necesidades concretas, no para prometer dinero fácil ni decisiones sin consecuencias.</p>
        </div>
        <div className="container realLifeGrid">
          <article className="lifeStory lifeStoryLarge">
            <Image src={assetPath("/images/phone-conversation.jpg")} alt="Persona atendiendo una llamada desde casa" fill sizes="(max-width: 820px) 100vw, 58vw" />
            <div><span>Gastos del hogar</span><h3>Un pago importante que llegó antes de lo previsto.</h3></div>
          </article>
          <article className="lifeStory">
            <Image src={assetPath("/images/people-at-table.jpg")} alt="Personas trabajando juntas alrededor de una mesa" fill sizes="(max-width: 820px) 100vw, 38vw" />
            <div><span>Imprevistos</span><h3>Una reparación o compra necesaria que no puede esperar.</h3></div>
          </article>
          <article className="lifeStory">
            <Image src={assetPath("/images/community.jpg")} alt="Grupo de personas compartiendo un momento frente al mar" fill sizes="(max-width: 820px) 100vw, 38vw" />
            <div><span>Proyectos personales</span><h3>Un plan que necesita presupuesto y fechas claras.</h3></div>
          </article>
        </div>
        <div className="container contextNotice">
          <Scale aria-hidden="true" />
          <p>Estas imágenes representan situaciones cotidianas; no son testimonios de clientes ni garantizan que un préstamo sea la mejor opción para cada caso.</p>
        </div>
      </section>

      <section className="trustProductSection">
        <div className="container trustProductGrid">
          <div className="trustProductVisual">
            <PhonePreview />
          </div>
          <div className="trustProductCopy">
            <span className="eyebrow eyebrowLight">Todo desde la app</span>
            <h2>Una experiencia clara, desde la simulación hasta el pago.</h2>
            <p>La pantalla concentra la información que necesitas para entender tu préstamo y darle seguimiento.</p>
            <div className="productProofList">
              <div><CircleDollarSign aria-hidden="true" /><span><strong>Monto y plazo</strong> dentro de las opciones disponibles para tu perfil.</span></div>
              <div><CalendarDays aria-hidden="true" /><span><strong>Fechas visibles</strong> para saber cuándo corresponde pagar.</span></div>
              <div><BanknoteArrowDown aria-hidden="true" /><span><strong>Depósito bancario</strong> a una cuenta mexicana a tu nombre.</span></div>
              <div><MessageCircleMore aria-hidden="true" /><span><strong>Orientación</strong> mediante canales oficiales publicados.</span></div>
            </div>
            <Link className="textLink lightLink" href="/como-funciona">Ver el proceso completo <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="trustSection transparencySection">
        <div className="container transparencyHeader">
          <div><span className="eyebrow">Transparencia de costos</span><h2>No te quedes solo con la tasa.</h2></div>
          <div><p>Para comparar un préstamo revisa monto recibido, plazo, interés, IVA y total a pagar. La simulación usa la tasa diaria mínima informada y no constituye una oferta.</p><Link className="textLink" href="/legal/costos">Ver todos los costos <ArrowRight aria-hidden="true" /></Link></div>
        </div>
        <div className="container transparencyTerms">
          <div><span>Tasa diaria</span><strong>0.09% desde</strong></div>
          <div><span>APR</span><strong>32%–371%</strong></div>
          <div><span>IVA</span><strong>16% sobre intereses</strong></div>
          <div><span>Apertura</span><strong>$0</strong></div>
        </div>
        <div className="container"><LoanCalculator /></div>
      </section>

      <section className="trustSection processEditorialSection">
        <div className="container processEditorialHeader">
          <span className="eyebrow">Cómo funciona</span>
          <h2>Cuatro momentos. Sin vueltas innecesarias.</h2>
          <p>El tiempo de evaluación y depósito puede variar según la validación de información y la operación bancaria.</p>
        </div>
        <div className="container processEditorialGrid">
          {process.map(({ icon: Icon, title, text }, index) => (
            <article key={title}>
              <span className="processEditorialNumber">0{index + 1}</span>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="securityEditorial">
        <div className="securityEditorialImage">
          <Image src={assetPath("/images/hero-real-life.jpg")} alt="Mujer consultando información en su teléfono desde casa" fill loading="eager" sizes="(max-width: 820px) 100vw, 48vw" />
        </div>
        <div className="securityEditorialCopy">
          <span className="eyebrow eyebrowLight">Seguridad y privacidad</span>
          <h2>Tu información no es un detalle administrativo.</h2>
          <p>Aplicamos medidas técnicas y operativas para reducir accesos no autorizados y utilizamos tus datos para evaluar, operar y atender el servicio conforme al aviso de privacidad.</p>
          <ul>
            <li><LockKeyhole aria-hidden="true" /> Controles de acceso a la información.</li>
            <li><Fingerprint aria-hidden="true" /> Validación de identidad durante el registro.</li>
            <li><ShieldCheck aria-hidden="true" /> Prevención y reporte de comunicaciones sospechosas.</li>
          </ul>
          <Link className="button securityButton" href="/seguridad">Conocer las medidas <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="trustSection responsibleSection">
        <div className="container responsibleGrid">
          <div>
            <span className="eyebrow">Uso responsable</span>
            <h2>Un préstamo debe caber en tu presupuesto, no desplazarlo.</h2>
            <p>Antes de solicitar, considera tus ingresos, otros pagos y el margen que necesitas para gastos básicos.</p>
            <Link className="textLink" href="/recursos/elegir-prestamo">Guía para elegir un préstamo <ArrowRight aria-hidden="true" /></Link>
          </div>
          <ol>
            {responsiblePoints.map((point, index) => <li key={point}><span>{index + 1}</span>{point}</li>)}
          </ol>
        </div>
      </section>

      <section className="officialSection">
        <div className="container officialGrid">
          <div className="officialIntro">
            <span className="eyebrow eyebrowLight">Canales oficiales</span>
            <h2>Sabes dónde encontrarnos.</h2>
            <p>Verifica siempre que el contacto coincida con la información publicada aquí y dentro de la app.</p>
          </div>
          <div className="officialDetails">
            <a href={siteConfig.phoneHref}><Phone aria-hidden="true" /><span>Teléfono de atención<strong>{siteConfig.phoneDisplay}</strong></span></a>
            <div><Clock3 aria-hidden="true" /><span>Horario<strong>8:00–18:00 h, Ciudad de México</strong></span></div>
            <div><Landmark aria-hidden="true" /><span>Domicilio<strong>{siteConfig.address}</strong></span></div>
          </div>
          <Link className="button officialButton" href="/contacto">Todos los canales <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="trustSection resourcesPreviewSection">
        <div className="container resourcesPreviewHeader">
          <div><span className="eyebrow">Aprender antes de decidir</span><h2>Recursos para entender mejor tu dinero.</h2></div>
          <Link className="textLink" href="/recursos">Ver centro de recursos <ArrowRight aria-hidden="true" /></Link>
        </div>
        <div className="container resourceCardGrid">
          {resources.map((resource, index) => (
            <article className="resourceCard" key={resource.slug}>
              <span className="resourceIndex">0{index + 1}</span>
              <span className="resourceCategory">{resource.category}</span>
              <h3>{resource.title}</h3>
              <p>{resource.excerpt}</p>
              <Link href={`/recursos/${resource.slug}`} aria-label={`Leer ${resource.title}`}>Leer guía <ArrowRight aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="trustSection trustFaqSection">
        <div className="container faqLayout">
          <div className="faqIntro">
            <span className="eyebrow">Antes de solicitar</span>
            <h2>Preguntas que vale la pena responder.</h2>
            <p>Revisa requisitos, evaluación, costos y pagos antes de comenzar.</p>
            <Link className="textLink" href="/ayuda">Ir al centro de ayuda <ArrowRight aria-hidden="true" /></Link>
          </div>
          <FaqList />
        </div>
      </section>

      <section className="finalDownloadSection">
        <Image src={assetPath("/images/community.jpg")} alt="Grupo de personas compartiendo un momento frente al mar" fill sizes="100vw" />
        <div className="finalDownloadShade" />
        <div className="container finalDownloadContent">
          <span className="eyebrow eyebrowLight">PuntoUno</span>
          <h2>Revisa, compara y decide desde tu celular.</h2>
          <p>Descarga la app por los canales oficiales. Nunca instales archivos enviados por mensajes o sitios no verificados.</p>
          <StoreButtons inverse />
        </div>
      </section>
    </>
  );
}
