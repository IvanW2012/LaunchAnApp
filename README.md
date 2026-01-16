# LaunchAnApp

A modern Next.js application built with TypeScript, TailwindCSS, and the App Router.

## Features

- ⚡️ Next.js 16 with App Router
- 🎨 TailwindCSS for modern, simplistic styling
- 📘 TypeScript for type safety
- 🧩 Modular component structure
- 🎣 Custom React hooks
- 📁 Organized folder structure

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. Install dependencies:

```bash
npm install
```

2. Copy the environment variables file:

```bash
cp .env.example .env.local
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

```
LaunchAnApp/
├── app/                    # App Router directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/                # Basic UI components
│   └── layout/            # Layout components
├── lib/                   # Utility functions and configs
│   ├── utils.ts           # Helper functions
│   └── constants.ts       # App constants
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript type definitions
└── public/                # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Path Aliases

The project uses TypeScript path aliases for cleaner imports:

- `@/components/*` - Components
- `@/lib/*` - Utility functions
- `@/hooks/*` - Custom hooks
- `@/types/*` - Type definitions
- `@/app/*` - App Router files

Example:
```typescript
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
```

## Supabase Setup

### Row Level Security (RLS) Configuration

If you encounter a `42501` error (RLS policy violation), you need to configure Row Level Security policies in your Supabase dashboard:

1. Go to your Supabase project dashboard
2. Navigate to **Authentication** → **Policies**
3. Select the `LaunchAnApp` table
4. Create the following policies:

   **Policy for SELECT (to read data):**
   - Policy name: `Allow public read access`
   - Allowed operation: `SELECT`
   - Policy definition: `true` (allows all reads)

   **Policy for INSERT (to add data):**
   - Policy name: `Allow public insert access`
   - Allowed operation: `INSERT`
   - Policy definition: `true` (allows all inserts)

   **Policy for UPDATE (optional, if needed):**
   - Policy name: `Allow public update access`
   - Allowed operation: `UPDATE`
   - Policy definition: `true` (allows all updates)

   **Policy for DELETE (optional, if needed):**
   - Policy name: `Allow public delete access`
   - Allowed operation: `DELETE`
   - Policy definition: `true` (allows all deletes)

**Note:** For production, you should use more restrictive policies based on user authentication.

### Alternative: Disable RLS (Development Only)

If you're just testing and want to disable RLS temporarily:

1. Go to **Table Editor** → Select `LaunchAnApp` table
2. Click on the table settings (gear icon)
3. Toggle off **"Enable Row Level Security"**

⚠️ **Warning:** Only disable RLS for development/testing. Never disable it in production without proper authentication.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Supabase RLS Documentation](https://supabase.com/docs/guides/auth/row-level-security)

## License

ISC
