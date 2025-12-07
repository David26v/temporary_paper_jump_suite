import { Crimson_Pro, Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  variable: "--font-crimson",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://paperjumpsuit.com"),
  title: {
    default: "Paper Jumpsuit | Exposing the Federal Justice System | Michael F. Schulze",
    template: "%s | Paper Jumpsuit",
  },
  description:
    "A raw, unfiltered look inside the federal justice system. Paper Jumpsuit exposes courtroom failures, judicial misconduct, Bureau of Prisons waste, and offers real reform solutions. By Michael F. Schulze.",
  keywords: [
    "federal justice system",
    "federal prison",
    "prison reform",
    "criminal justice reform",
    "judicial misconduct",
    "Bureau of Prisons",
    "BOP reform",
    "legal system corruption",
    "appellate reform",
    "parole reform",
    "federal court system",
    "prison memoir",
    "legal handbook",
    "Michael F. Schulze",
    "Paper Jumpsuit",
    "federal sentencing",
    "wrongful conviction",
    "court system failures",
    "prison industrial complex",
    "justice reform book",
  ],
  authors: [{ name: "Michael F. Schulze", url: "https://paperjumpsuit.com" }],
  creator: "Michael F. Schulze",
  publisher: "Michael F. Schulze",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Paper Jumpsuit | Exposing the Federal Justice System",
    description:
      "A raw, unfiltered look inside the federal justice system. War stories, case law, and survival from someone who lived it and beat the system.",
    url: "https://paperjumpsuit.com",
    siteName: "Paper Jumpsuit",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Paper Jumpsuit - Exposing the Federal Justice System by Michael F. Schulze",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paper Jumpsuit | Exposing the Federal Justice System",
    description:
      "A raw, unfiltered look inside the federal justice system by Michael F. Schulze. Real defendants. Real rulings. Real consequences.",
    images: ["/og-image.jpg"],
    creator: "@paperjumpsuit",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://paperjumpsuit.com",
  },
  category: "Books",
};

export default function RootLayout({ children }) {
  const jsonLdWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Paper Jumpsuit",
    url: "https://paperjumpsuit.com",
    description: "A raw, unfiltered look inside the federal justice system by Michael F. Schulze.",
    author: {
      "@type": "Person",
      name: "Michael F. Schulze",
    },
  };

  const jsonLdBook = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "Paper Jumpsuit",
    alternateName: "Paper Jumpsuit: Exposing the Federal Justice System",
    author: {
      "@type": "Person",
      name: "Michael F. Schulze",
      description: "Author who spent two decades studying law from inside federal prison.",
    },
    description:
      "A raw, unfiltered look inside the federal justice system. Part memoir, part legal handbook, part battle manual. Exposing courtroom failures, judicial misconduct, and Bureau of Prisons waste.",
    genre: ["Legal", "Memoir", "Criminal Justice", "Reform", "Non-fiction"],
    inLanguage: "en-US",
    bookFormat: "https://schema.org/Paperback",
    numberOfPages: 250,
    publisher: {
      "@type": "Organization",
      name: "Michael F. Schulze",
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      price: "24.99",
      priceCurrency: "USD",
      url: "https://paperjumpsuit.com",
      seller: {
        "@type": "Person",
        name: "Michael F. Schulze",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "1",
    },
  };

  const jsonLdPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Michael F. Schulze",
    jobTitle: "Author",
    description:
      "Michael F. Schulze spent two decades studying law from inside federal prison. His firsthand experience gives readers a level of clarity and truth most attorneys never reach.",
    url: "https://paperjumpsuit.com",
    sameAs: ["https://paperjumpsuit.com"],
  };

  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://paperjumpsuit.com" />
        <meta name="author" content="Michael F. Schulze" />
        <meta name="publisher" content="Michael F. Schulze" />
        <meta name="copyright" content="© 2025 Michael F. Schulze" />
        <meta name="subject" content="Federal Justice System Reform" />
        <meta name="classification" content="Books/Legal/Reform" />
        <meta name="coverage" content="United States" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        <meta name="revisit-after" content="7 days" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBook) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
      </head>
      <body className={`${crimsonPro.variable} ${inter.variable} antialiased`}>
        {children}
        <Footer />
      </body>
    </html>
  );
}