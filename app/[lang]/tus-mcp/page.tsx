import type { Metadata } from "next";
import { Locale } from "../dictionaries";

const baseUrl = "https://nicolas-calvache.com/tus-mcp";
const repositoryUrl = "https://github.com/NullTrisp/tus-mcp";
const supportUrl = `${repositoryUrl}/issues`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const spanish = lang === "es";

  return {
    title: `TUS Santander MCP | ${spanish ? "Información legal" : "Legal information"}`,
    description: spanish
      ? "Información, soporte, política de privacidad y términos de servicio de TUS Santander MCP."
      : "Information, support, privacy policy, and terms of service for TUS Santander MCP.",
    alternates: { canonical: baseUrl },
  };
}

const copy = {
  es: {
    eyebrow: "SERVICIO MCP // INFORMACIÓN PÚBLICA",
    title: "TUS Santander MCP",
    intro:
      "Servidor MCP público y de solo lectura para consultar datos oficiales de autobuses TUS y estaciones TUeBICI de Santander.",
    urlsTitle: "URLs de la aplicación",
    website: "Sitio web",
    support: "Atención al cliente",
    privacy: "Política de privacidad",
    terms: "Términos de servicio",
    source: "Ver código fuente",
    privacyTitle: "Política de privacidad",
    privacyText: [
      "TUS Santander MCP no requiere registro, cuenta de usuario, credenciales ni datos de pago. El servicio no almacena datos personales proporcionados por el usuario.",
      "Los términos de búsqueda, números de parada o línea y demás parámetros enviados a las herramientas se procesan únicamente para responder a cada solicitud y no se conservan en una base de datos. El servicio consulta por HTTPS la API de Datos Abiertos del Ayuntamiento de Santander y el feed GBFS oficial de TUeBICI/Nextbike.",
      "Cuando ChatGPT proporciona una ubicación aproximada, el servicio puede procesar temporalmente sus coordenadas y datos asociados para responder a consultas sobre paradas, estaciones o puntos cercanos. Esta información no se almacena, no se utiliza para seguimiento y no debe considerarse una ubicación GPS precisa.",
      "No utilizamos cookies publicitarias, analítica de marketing ni vendemos datos. El proveedor de alojamiento puede procesar temporalmente datos técnicos habituales, como la dirección IP y metadatos de la solicitud, para operar, proteger y diagnosticar el servicio.",
      "Los sitios y fuentes de terceros enlazados aplican sus propias políticas. Para cualquier consulta sobre privacidad, utiliza el canal de soporte indicado en esta página.",
    ],
    termsTitle: "Términos de servicio",
    termsText: [
      "Al utilizar TUS Santander MCP aceptas estos términos. El servicio ofrece acceso informativo y de solo lectura a datos públicos de movilidad; no vende billetes, no gestiona cuentas y no modifica sistemas de transporte.",
      "Los horarios, estimaciones, posiciones, disponibilidad y demás resultados proceden de fuentes externas y pueden contener retrasos, errores o interrupciones. No deben usarse como única fuente para decisiones críticas, emergencias o compromisos de viaje.",
      "Debes utilizar el servicio de forma lícita y no intentar degradarlo, eludir sus límites, automatizar tráfico abusivo ni interferir con su infraestructura o con las fuentes de datos. Podemos limitar o suspender el acceso para proteger el servicio.",
      "El servicio se proporciona tal cual y según disponibilidad, sin garantías de continuidad o exactitud. En la medida permitida por la ley, su responsable no será responsable de pérdidas indirectas derivadas del uso o de la imposibilidad de uso. Estos términos pueden actualizarse publicando una nueva versión en esta URL.",
    ],
    updated: "Última actualización: 23 de agosto de 2026",
  },
  en: {
    eyebrow: "MCP SERVICE // PUBLIC INFORMATION",
    title: "TUS Santander MCP",
    intro:
      "A public, read-only MCP server for official Santander TUS bus and TUeBICI station data.",
    urlsTitle: "Application URLs",
    website: "Website",
    support: "Customer support",
    privacy: "Privacy policy",
    terms: "Terms of Service",
    source: "View source code",
    privacyTitle: "Privacy policy",
    privacyText: [
      "TUS Santander MCP requires no registration, user account, credentials, or payment data. The service does not store personal data supplied by users.",
      "Search terms, stop or line numbers, and other tool parameters are processed only to answer each request and are not retained in a database. The service uses HTTPS to query Santander City Council's Open Data API and the official TUeBICI/Nextbike GBFS feed.",
      "When ChatGPT provides an approximate location, the service may temporarily process its coordinates and related metadata to answer queries about nearby stops, stations, or points. This information is not stored, is not used for tracking, and should not be treated as precise GPS location.",
      "We do not use advertising cookies or marketing analytics, and we do not sell data. The hosting provider may temporarily process standard technical data, such as IP addresses and request metadata, to operate, secure, and diagnose the service.",
      "Linked third-party sites and data sources apply their own policies. For privacy questions, use the support channel listed on this page.",
    ],
    termsTitle: "Terms of Service",
    termsText: [
      "By using TUS Santander MCP, you agree to these terms. The service provides informational, read-only access to public mobility data; it does not sell tickets, manage accounts, or modify transport systems.",
      "Schedules, estimates, positions, availability, and other results come from external sources and may be delayed, inaccurate, or unavailable. Do not use them as the sole source for critical decisions, emergencies, or travel commitments.",
      "You must use the service lawfully and must not degrade it, bypass its limits, generate abusive automated traffic, or interfere with its infrastructure or data sources. Access may be limited or suspended to protect the service.",
      "The service is provided as is and as available, without guarantees of continuity or accuracy. To the extent permitted by law, its operator is not liable for indirect losses resulting from its use or unavailability. These terms may be updated by publishing a new version at this URL.",
    ],
    updated: "Last updated: August 23, 2026",
  },
};

export default async function TusMcpPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  const text = copy[lang] ?? copy.en;
  const urls = [
    [text.website, baseUrl],
    [text.support, supportUrl],
    [text.privacy, `${baseUrl}#privacy`],
    [text.terms, `${baseUrl}#terms`],
  ];

  return (
    <main className="w-full max-w-5xl mx-auto px-6 py-12 md:px-12 md:py-20">
        <header className="mb-12 border-l-4 border-primary pl-6">
          <p className="mb-3 font-mono text-xs tracking-[0.2em] text-primary">
            {text.eyebrow}
          </p>
          <h1 className="text-3xl font-bold text-white md:text-5xl">{text.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-text-muted">{text.intro}</p>
          <a
            className="mt-5 inline-block font-mono text-sm text-primary underline underline-offset-4 hover:text-blue-300"
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {text.source} ↗
          </a>
        </header>

        <section aria-labelledby="application-urls" className="mb-16">
          <h2 id="application-urls" className="mb-6 font-mono text-xl font-semibold text-white">
            {text.urlsTitle}
          </h2>
          <dl className="grid gap-px overflow-hidden border border-border-color bg-border-color md:grid-cols-2">
            {urls.map(([label, url]) => (
              <div key={label} className="bg-panel-bg p-5">
                <dt className="mb-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                  {label} URL
                </dt>
                <dd>
                  <a
                    className="break-all text-primary underline underline-offset-4 hover:text-blue-300"
                    href={url}
                  >
                    {url}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="space-y-16">
          <LegalSection id="privacy" title={text.privacyTitle} paragraphs={text.privacyText} />
          <LegalSection id="terms" title={text.termsTitle} paragraphs={text.termsText} />
        </div>

        <p className="mt-16 border-t border-border-color pt-6 font-mono text-xs text-text-muted">
          {text.updated}
        </p>
    </main>
  );
}

function LegalSection({
  id,
  title,
  paragraphs,
}: {
  id: string;
  title: string;
  paragraphs: string[];
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <h2 id={`${id}-title`} className="mb-6 text-2xl font-bold text-white md:text-3xl">
        {title}
      </h2>
      <div className="space-y-4 leading-7 text-slate-300">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
