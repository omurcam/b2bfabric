# Aurora International

A fully-configured Next.js 14 starter with internationalization (i18n), RTL support, and brand theming built-in.

## 🌟 Features

- **Next.js 14** with App Router and TypeScript
- **Multilingual routing** for `/tr`, `/en`, `/fr`, `/ar`
- **RTL support** with automatic direction switching for Arabic
- **Google Fonts integration** (Inter for Latin, Noto Sans Arabic)
- **Brand design tokens** exposed as CSS variables and Tailwind utilities
- **SEO-ready** with Open Graph, Twitter cards, and hreflang alternates
- **Tailwind CSS** with custom color system
- **ESLint + Prettier** configured for code quality
- **PNPM** for fast, efficient package management

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- PNPM (automatically installed globally)

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) to see the app. You'll be redirected to the default locale (`/en`).

## 📁 Project Structure

```
src/
├── app/
│   ├── [locale]/          # Locale-specific pages
│   │   ├── layout.tsx     # Locale layout wrapper
│   │   └── page.tsx       # Home page with i18n content
│   ├── fonts/             # Local font files (Geist)
│   ├── globals.css        # Global styles & CSS variables
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Root redirect handler
├── i18n/
│   └── config.ts          # i18n configuration & utilities
└── middleware.ts          # Locale routing middleware
```

## 🌐 Internationalization

### Supported Locales

| Locale | Language | Direction |
| ------ | -------- | --------- |
| `/tr`  | Türkçe   | LTR       |
| `/en`  | English  | LTR       |
| `/fr`  | Français | LTR       |
| `/ar`  | العربية  | RTL       |

### Adding a New Locale

1. Update `src/i18n/config.ts`:

   ```ts
   export const locales = ['tr', 'en', 'fr', 'ar', 'de'] as const;
   export const localeNames = {
     // ...existing
     de: 'Deutsch',
   };
   ```

2. Add translations in `src/app/[locale]/page.tsx` copy object

3. If the locale is RTL, add it to `rtlLocales` array:
   ```ts
   export const rtlLocales: readonly Locale[] = ['ar', 'he'];
   ```

## 🎨 Theming

### Brand Colors

All colors are defined as CSS variables in `globals.css` and available as Tailwind utilities:

```tsx
<div className="bg-brand-primary text-white">
  <p className="text-body-secondary">Secondary text</p>
</div>
```

**Available color tokens:**

- `brand-primary`, `brand-secondary`, `brand-accent`
- `brand-success`, `brand-warning`, `brand-error`, `brand-info`
- `surface`, `surface-secondary`, `surface-tertiary`
- `body`, `body-secondary`, `body-tertiary`
- `border`, `border-hover`

### Design Tokens

- **Border radius**: `rounded-xs`, `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-pill`
- **Shadows**: `shadow-soft` (adaptive for light/dark mode)
- **Fonts**: Automatically switches between Inter (Latin) and Noto Sans Arabic (RTL)

### Dark Mode

The theme automatically adapts to user preference via `prefers-color-scheme`. Dark mode variants are preconfigured for all color tokens.

## 🧩 RTL Support

The app automatically detects RTL locales and applies `dir="rtl"` to the `<html>` tag. Font family is also switched to prioritize Arabic fonts.

### RTL Utilities

- `.rtl-flip`: Flips elements horizontally
- `.rtl-mirror`: Flips elements in RTL contexts only

Example:

```tsx
<ChevronIcon className="rtl-mirror" />
```

## 📋 Scripts

| Command      | Description                          |
| ------------ | ------------------------------------ |
| `pnpm dev`   | Start development server (port 3000) |
| `pnpm build` | Build for production                 |
| `pnpm start` | Start production server              |
| `pnpm lint`  | Run ESLint                           |

## 🔧 Configuration

### Environment Variables

Create `.env.local` for local environment variables:

```env
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

This is used for generating absolute URLs in metadata (Open Graph, hreflang, etc.).

### Metadata & SEO

Default metadata is configured in `src/app/layout.tsx`. Customize:

- Site title & description
- Open Graph tags
- Twitter cards
- hreflang alternates

## 📦 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Fonts**: [Google Fonts](https://fonts.google.com/) (Inter, Noto Sans Arabic)
- **Linting**: [ESLint](https://eslint.org/)
- **Formatting**: [Prettier](https://prettier.io/)
- **Package Manager**: [PNPM](https://pnpm.io/)

## 📝 License

This project is open source and available under the MIT License.
