import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, localeNames, locales, type Locale } from '@/i18n/config';

type HomePageProps = {
  params: { locale: string };
};

type Copy = {
  badge: string;
  heroTitle: string;
  heroLead: string;
  ctas: {
    primary: string;
    secondary: string;
  };
  languagesHeading: string;
  featuresHeading: string;
  languageLabel: string;
  localeLabel: string;
  features: Array<{ title: string; description: string }>;
};

const copy: Record<Locale, Copy> = {
  en: {
    badge: 'Aurora International',
    heroTitle: 'Build experiences that speak every language',
    heroLead:
      'Aurora International scaffolds Next.js 14 with multilingual routing, RTL awareness, and cohesive theming tokens to get teams shipping faster.',
    ctas: {
      primary: 'See the feature list',
      secondary: 'Read the documentation',
    },
    languagesHeading: 'Switch language',
    featuresHeading: 'What’s inside',
    languageLabel: 'Current language',
    localeLabel: 'Locale code',
    features: [
      {
        title: 'App Router + i18n',
        description:
          'Segment-based locale routing ready for /tr, /en, /fr, /ar with static generation.',
      },
      {
        title: 'Responsive RTL',
        description:
          'Direction is toggled automatically when navigating to right-to-left locales.',
      },
      {
        title: 'Brand design tokens',
        description:
          'Unified colors, radii, and shadows exposed as CSS variables and Tailwind utilities.',
      },
      {
        title: 'SEO-ready metadata',
        description:
          'Open Graph, Twitter cards, and hreflang alternates preconfigured for discoverability.',
      },
    ],
  },
  tr: {
    badge: 'Aurora International',
    heroTitle: 'Her dilde konuşan deneyimler oluşturun',
    heroLead:
      'Aurora International, çok dilli yönlendirme, RTL farkındalığı ve tutarlı tema belirteçleriyle Next.js 14 altyapısını hızla kurar.',
    ctas: {
      primary: 'Özelliklere göz at',
      secondary: 'Dokümantasyonu oku',
    },
    languagesHeading: 'Dili değiştir',
    featuresHeading: 'Neler dahil',
    languageLabel: 'Aktif dil',
    localeLabel: 'Yerel kodu',
    features: [
      {
        title: 'App Router ve i18n',
        description:
          'Segment tabanlı yönlendirme /tr, /en, /fr, /ar için statik olarak hazır.',
      },
      {
        title: 'Duyarlı RTL',
        description:
          'Sağdan sola dilleri ziyaret ettiğinizde yön otomatik olarak değişir.',
      },
      {
        title: 'Marka tasarım belirteçleri',
        description:
          'Renkler, köşe yumuşatmaları ve gölgeler CSS değişkenleri ve Tailwind sınıflarıyla sunulur.',
      },
      {
        title: 'SEO için hazır meta veriler',
        description:
          'Open Graph, Twitter kartları ve hreflang alternatifleri bulunabilirlik için yapılandırıldı.',
      },
    ],
  },
  fr: {
    badge: 'Aurora International',
    heroTitle: 'Créez des expériences qui parlent toutes les langues',
    heroLead:
      'Aurora International met en place Next.js 14 avec routage multilingue, prise en charge RTL et tokens de thème cohérents pour accélérer vos lancements.',
    ctas: {
      primary: 'Voir les fonctionnalités',
      secondary: 'Lire la documentation',
    },
    languagesHeading: 'Changer de langue',
    featuresHeading: 'Inclus par défaut',
    languageLabel: 'Langue active',
    localeLabel: 'Code langue',
    features: [
      {
        title: 'App Router et i18n',
        description:
          'Routage segmenté prêt pour /tr, /en, /fr, /ar avec génération statique.',
      },
      {
        title: 'RTL réactif',
        description:
          'L’orientation bascule automatiquement lors de la navigation vers les locales RTL.',
      },
      {
        title: 'Tokens de design de marque',
        description:
          'Palette, rayons et ombres unifiés exposés via des variables CSS et Tailwind.',
      },
      {
        title: 'Méta-données prêtes pour le SEO',
        description:
          'Open Graph, cartes Twitter et hreflang configurés pour une visibilité optimale.',
      },
    ],
  },
  ar: {
    badge: 'أورورا إنترناشيونال',
    heroTitle: 'ابتكر تجارب تتحدث بجميع اللغات',
    heroLead:
      'يوفر Aurora International بنية Next.js 14 مع توجيه متعدد اللغات ودعم RTL ورموز تصميم متناسقة لتسريع الإطلاق.',
    ctas: {
      primary: 'اكتشف المزايا',
      secondary: 'اقرأ التوثيق',
    },
    languagesHeading: 'تغيير اللغة',
    featuresHeading: 'ما الذي ستحصل عليه',
    languageLabel: 'اللغة الحالية',
    localeLabel: 'رمز اللغة',
    features: [
      {
        title: 'App Router و i18n',
        description:
          'توجيه مقطعي جاهز لمسارات ‎/tr‎ و‎/en‎ و‎/fr‎ و‎/ar‎ مع توليد ثابت.',
      },
      {
        title: 'دعم RTL ذكي',
        description: 'يتحول اتجاه الواجهة تلقائياً عند زيارة المسارات العربية.',
      },
      {
        title: 'رموز تصميم للعلامة',
        description:
          'لوحة ألوان وأنماط متناسقة متوفرة عبر متغيرات CSS وTailwind.',
      },
      {
        title: 'بيانات وصفية جاهزة للإطلاق',
        description:
          'تم إعداد Open Graph وروابط hreflang وبطاقات تويتر لتحسين محركات البحث.',
      },
    ],
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function LocaleHome({ params }: HomePageProps) {
  const localeParam = params.locale;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam as Locale;
  const t = copy[locale];

  return (
    <main className="relative isolate mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 py-16 sm:px-10 lg:px-14">
      <section className="flex flex-col gap-10 text-center md:text-left">
        <span className="mx-auto inline-flex items-center justify-center rounded-full bg-surface-tertiary px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-body-tertiary md:mx-0">
          {t.badge}
        </span>
        <div className="space-y-6">
          <h1 className="text-4xl font-semibold leading-tight text-body sm:text-5xl lg:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-body-secondary md:mx-0">
            {t.heroLead}
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row md:items-start">
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-primary-dark"
            >
              {t.ctas.primary}
            </a>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-semibold text-body transition hover:border-brand-primary hover:text-brand-primary"
            >
              {t.ctas.secondary}
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface-secondary/80 p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-body">{t.languageLabel}</p>
            <p className="text-body-secondary">{localeNames[locale]}</p>
          </div>
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-body">{t.localeLabel}</p>
            <code className="inline-flex min-w-[4rem] justify-center rounded-full bg-surface-tertiary px-3 py-1 text-body-secondary">
              {locale}
            </code>
          </div>
        </div>
      </section>

      <section aria-labelledby="language-switcher" className="space-y-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <h2
            id="language-switcher"
            className="text-xl font-semibold text-body"
          >
            {t.languagesHeading}
          </h2>
          <p className="text-sm text-body-tertiary">/tr • /en • /fr • /ar</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {locales.map((code) => (
            <Link
              key={code}
              href={`/${code}`}
              locale={false}
              className={`rounded-2xl border px-4 py-3 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${
                code === locale
                  ? 'border-brand-primary bg-brand-primary text-white shadow-soft'
                  : 'border-border bg-surface hover:border-brand-primary/80 hover:bg-surface-secondary'
              }`}
            >
              <span className="block text-base leading-tight">
                {localeNames[code as Locale]}
              </span>
              <span className="text-xs text-body-tertiary">/{code}</span>
            </Link>
          ))}
        </div>
      </section>

      <section
        id="features"
        aria-labelledby="feature-heading"
        className="space-y-8"
      >
        <h2 id="feature-heading" className="text-2xl font-semibold text-body">
          {t.featuresHeading}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {t.features.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-3xl border border-border bg-surface-secondary/70 p-6 transition hover:border-brand-primary/60 hover:bg-surface"
            >
              <h3 className="text-lg font-semibold text-body">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-body-secondary">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
