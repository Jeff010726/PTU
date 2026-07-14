export const siteConfig = {
  name: "PuntoUno",
  description:
    "Solicita un préstamo personal desde tu celular, con información clara y un proceso 100% digital.",
  phoneDisplay: "+52 55 7193 5581",
  phoneHref: "tel:+525571935581",
  serviceHours: "Todos los días, de 8:00 a 18:00 h (Ciudad de México)",
  address:
    "Calle Zapote Mz 2 Lt 1A, Col. Otra, Iztapalapa, Ciudad de México, C.P. 09640, México",
  website: "https://www.stalliongrowth.com",
  supportEmail: "",
  storeLinks: {
    googlePlay: "https://play.google.com/store/search?q=PuntoUno&c=apps",
    appStore: "",
  },
} as const;

export const loanTerms = {
  maximumAmount: 40000,
  minimumTerm: 91,
  maximumTerm: 360,
  dailyRateFrom: 0.0009,
  aprFrom: 32,
  aprTo: 371,
  vatRate: 0.16,
  openingFee: 0,
} as const;

export const navItems = [
  { href: "/prestamo", label: "Producto" },
  { href: "/como-funciona", label: "Cómo funciona" },
  { href: "/seguridad", label: "Seguridad" },
  { href: "/recursos", label: "Recursos" },
  { href: "/nosotros", label: "Nosotros" },
] as const;

export const faqs = [
  {
    question: "¿Cuánto puedo solicitar?",
    answer:
      "Puedes solicitar hasta $40,000 MXN. El monto disponible para cada persona depende de la evaluación de su solicitud y de su historial de pago dentro de PuntoUno.",
  },
  {
    question: "¿Qué necesito para solicitar un préstamo?",
    answer:
      "Debes tener al menos 18 años, ser ciudadano mexicano, contar con una identificación INE vigente, un número celular activo y una cuenta bancaria mexicana a tu nombre.",
  },
  {
    question: "¿Cuánto tarda el proceso?",
    answer:
      "El registro y la captura de datos se realizan en pocos minutos. El tiempo de evaluación y dispersión puede variar según la validación de la información y la operación bancaria.",
  },
  {
    question: "¿PuntoUno cobra comisión por apertura?",
    answer:
      "No. La comisión por apertura es de $0. Antes de aceptar, la app muestra el monto, plazo, intereses, IVA y total a pagar aplicables a tu oferta.",
  },
  {
    question: "¿Cómo realizo un pago?",
    answer:
      "Consulta las opciones disponibles dentro de la app y sigue las instrucciones correspondientes. Conserva tu comprobante hasta que el pago aparezca reflejado.",
  },
  {
    question: "¿Solicitar garantiza la aprobación?",
    answer:
      "No. Toda solicitud está sujeta a evaluación. La instalación de la app, el registro o el envío de información no garantizan la aprobación ni un monto específico.",
  },
] as const;
