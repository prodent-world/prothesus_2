# Prothesus 2 (`prothesus-react`)

Dental laboratory and prosthesis case management platform built with Next.js (App Router), TypeScript, and Supabase.

## Features

- **Case Management & Workflow Tracking**: Manage dental cases across production stages (`new_cases`, `progress_cases`, `cases_prototype`, `cases_try_one`, `cases_try_biscuit`, `cases_delivery`, `cases_comments`, `finished`).
- **Odontogram & 3D STL Viewer**: Interactive dental chart (`OdontoGraph` / `odontCanvas`) and 3D STL model preview (`react-stl-viewer`, `three`).
- **Clinics, Labs & Collaborators**: Manage clinics, dental labs, collaborator accounts, and onboarding requests.
- **Acts & Pricing**: Configure dental acts and clinic/lab pricing tables.
- **Invoicing & PDF Export**: Generate and download case invoices as PDFs (`@react-pdf/renderer`, `jspdf`, `canvas2pdf`).
- **Role-Based Access Control (RBAC)**: Fine-grained permissions powered by CASL (`@casl/ability`) and Supabase Auth.
- **Search, Analytics & Storage**: Instant search with Meilisearch, analytics with PostHog, and media/file integration with Supabase Storage and Google Drive.

## Tech Stack

- **Framework**: Next.js 13.4 (App Router), React 18, TypeScript 5
- **Backend & Auth**: Supabase (`@supabase/supabase-js`, `@supabase/ssr`, Edge Functions)
- **UI**: PrimeReact, PrimeFlex, Material React Table, MUI X Date Pickers, FontAwesome, TinyMCE
- **3D & Graphics**: Three.js, `react-stl-viewer`, HTML5 Canvas (`odontCanvas`)
- **PDF & Barcodes**: `@react-pdf/renderer`, `jspdf`, `pdfjs-dist`, `bwip-js`
- **Search & Analytics**: Meilisearch, PostHog

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- A configured Supabase project (and optional Meilisearch / Google Drive / PostHog credentials in `.env`)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the application for production
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
- `npm run format` — Format source files with Prettier
- `npm run generate:schema` — Generate OpenAPI TypeScript client from `supa.json`
- `npm run generate:api` — Generate API hooks/client using Orval (`orval.config.js`)

## Project Structure

```text
├── app/                  # Next.js App Router pages, layouts, and API routes
│   ├── (full-page)/      # Auth, landing, and error pages
│   ├── api/              # Auth callbacks and upload API routes
│   ├── app/              # Main authenticated application modules
│   │   ├── acts/         # Dental acts and pricing
│   │   ├── cases/        # Case lifecycle, odontogram, and media
│   │   ├── clinics/      # Clinics management
│   │   ├── collaborators/# Collaborators and requests
│   │   ├── config/       # App & user configuration
│   │   ├── invoice/      # Invoice builder and PDF generation
│   │   └── labs/         # Labs and clinic requests
│   └── reset/            # Password reset flow
├── components/           # Shared UI components (tables, forms, chat, permissions)
├── layout/               # Application shell, menu, and layout context
├── public/               # Static assets, themes, fonts, and tooth SVGs
├── styles/               # Global and layout SCSS styles
├── supabase/             # Supabase config and Edge Functions
├── types/                # TypeScript definitions and generated schema types
└── utils/                # Helpers (Supabase clients, Google Drive, odontCanvas, canvas2pdf)
```

## License

See [LICENSE.md](./LICENSE.md).
