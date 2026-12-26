import type { Metadata } from "next";
<<<<<<< HEAD
import { Inter, JetBrains_Mono } from "next/font/google";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";
import Providers from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
=======
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], display: "swap" });
>>>>>>> c3f2062e0f5c03a03108e21afd2de3ec04588de5

const siteSummary =
  "Third-year Computer Science student focused on Data Analytics, with hands-on experience in Python, SQL, Pandas, NumPy, Exploratory Data Analysis (EDA), and Data Visualization. Developed data-driven projects involving Ola/Uber cancellation analysis, Delhi weather and AQI trends, sports footwear sales and consumer behavior, and ICC T20 World Cup 2024 cricket analytics. Skilled in data cleaning, preprocessing, statistical analysis, trend identification, visualization, and extracting actionable insights from datasets. Experienced in building interactive dashboards and AI assisted development workflows using Claude Code and Antigravity, leveraging rapid prototyping and vibe-coding to accelerate project development.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-ksaneeshkashyap.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: "Aneesh Kashyap | Software Engineering Candidate & Data Analyst",
  description: siteSummary,
  keywords: [
    "Aneesh Kashyap",
    "Software Engineering Candidate",
    "Data Analyst",
    "Computer Science Engineering",
    "SVCE Chennai",
    "Python",
    "C++",
    "Object-Oriented Programming",
    "Data Structures and Algorithms",
    "Exploratory Data Analysis",
    "Machine Learning",
    "Scikit-learn",
    "React",
    "Next.js",
    "SQL",
    "Pandas",
    "NumPy",
    "Power BI",
    "ACM Student Chapter",
  ],
  authors: [{ name: "Aneesh Kashyap K S" }],
  openGraph: {
    title: "Aneesh Kashyap | Software Engineering Candidate & Data Analyst",
    description: siteSummary,
    url: "https://portfolio-ksaneeshkashyap.vercel.app/",
    siteName: "Aneesh Kashyap Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aneesh Kashyap | Software Engineering Candidate & Data Analyst",
    description: siteSummary,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aneesh Kashyap K S",
  url: "https://portfolio-ksaneeshkashyap.vercel.app/",
  email: "mailto:ksaneeshkashyap@gmail.com",
  telephone: "+91 7397303538",
  jobTitle: "Software Engineering Candidate & Data Analyst",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Sri Venkateswara College of Engineering",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressCountry: "IN",
    },
  },
  sameAs: [
    "https://github.com/aneeshkashyap",
    "https://linkedin.com/in/aneeshkashyap-k-s",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
<<<<<<< HEAD
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
=======
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
>>>>>>> c3f2062e0f5c03a03108e21afd2de3ec04588de5
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
<<<<<<< HEAD
        className="min-h-full flex flex-col font-sans selection:bg-[var(--accent-soft)] selection:text-[var(--text-0)] transition-colors duration-300"
=======
        className="min-h-full flex flex-col selection:bg-lime-400/20 selection:text-lime-100 transition-colors duration-300"
>>>>>>> c3f2062e0f5c03a03108e21afd2de3ec04588de5
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
