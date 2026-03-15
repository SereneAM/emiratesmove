import './globals.css';

export const metadata = {
  title: 'UAE Relocation Calculator — Can You Afford to Move?',
  description:
    'Free calculator to estimate the true cost of moving to the UAE. Covers rent by area, school fees, visa costs, groceries, transport, and hidden expenses across Dubai, Abu Dhabi, Sharjah, and all emirates.',
  keywords: [
    'UAE cost of living',
    'Dubai salary calculator',
    'Abu Dhabi relocation cost',
    'move to UAE',
    'Dubai rent calculator',
    'UAE school fees',
    'expat UAE budget',
    'Sharjah cost of living',
    'Al Ain rent',
    'Dubai vs Abu Dhabi',
    'UAE relocation guide',
  ],
  openGraph: {
    title: 'UAE Relocation Calculator — Can You Afford to Move?',
    description:
      'Free tool to estimate rent, school fees, visa costs, and total monthly expenses for moving to the UAE. Covers all 7 emirates with area-level detail.',
    type: 'website',
    locale: 'en_AE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UAE Relocation Calculator',
    description:
      'Estimate the true cost of relocating to the UAE. Covers rent, schools, visas, and hidden costs.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        {/* Fonts for article pages (Instrument Serif + DM Sans) */}
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
