This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Contact email setup

The contact form sends messages through SMTP. Copy `.env.example` to `.env.local` and set
the SMTP credentials for your email provider before running the app. `SMTP_SECURE` should be
`true` for implicit TLS (usually port 465) and `false` for STARTTLS (usually port 587).

For Gmail, use:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-gmail-address@gmail.com
SMTP_PASSWORD=your-16-character-google-app-password
SMTP_FROM=Portfolio Contact <your-gmail-address@gmail.com>
CONTACT_EMAIL=your-gmail-address@gmail.com
```

Use a Google App Password, not your regular Google password. Remove spaces from the
16-character App Password when putting it in `.env.local`. Never commit `.env.local` or
share the App Password.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## CV generation

The one-page English and French CVs are generated from a single source file:

```bash
pip install -r scripts/requirements.txt
python scripts/generate_cv.py
```

This writes `public/downloads/Mohamed_Khalil_Jammazi_CV_EN.pdf` and
`public/downloads/Mohamed_Khalil_Jammazi_CV_FR.pdf` (the files served by the `/resume` page)
and copies both PDFs to your Desktop for job applications.
