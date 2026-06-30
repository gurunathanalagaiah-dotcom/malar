import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "மலர் ஆன்லைன் பதிவு மையம் | தொழிலாளர் நல வாரியம்",
  description: "கனிஷ்கா கட்டுமானம் (ம) அமைப்பு சாரா தொழிலாளர்கள் நலச் சங்கம் - அனைத்து நலவாரிய சேவைகளும் செய்துதரப்படும்",
  keywords: "தொழிலாளர் நல வாரியம், நலவாரிய சேவைகள், தென்காசி, வாசுதேவநல்லூர், கட்டுமான தொழிலாளர்கள்",
  authors: [{ name: "கனிஷ்கா கட்டுமானம் நலச் சங்கம்" }],
  openGraph: {
    title: "மலர் ஆன்லைன் பதிவு மையம்",
    description: "தொழிலாளர் நல வாரியத்தில் உறுப்பினராகி நலன் பெறுங்கள்",
    type: "website",
    locale: "ta_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ta">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "கனிஷ்கா கட்டுமானம் (ம) அமைப்பு சாரா தொழிலாளர்கள் நலச் சங்கம்",
              "alternateName": "மலர் ஆன்லைன் பதிவு மையம்",
              "url": "https://example.com",
              "telephone": "+91-91500-86906",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "வடக்கு ரதவீதி, செண்பக விநாயகர் கோவில் அருகில்",
                "addressLocality": "வாசுதேவநல்லூர்",
                "addressRegion": "தென்காசி மாவட்டம்",
                "postalCode": "627758",
                "addressCountry": "IN",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background antialiased">
        {children}
      </body>
    </html>
  );
}
