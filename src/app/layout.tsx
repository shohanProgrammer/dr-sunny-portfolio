import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Md. Sanwar Hossain – Cardiologist | Heart Specialist",
  description:
    "Dr. Md. Sanwar Hossain is an expert cardiologist specializing in heart disease, ECG, echocardiography, and preventive cardiac care. Book an appointment today.",
  keywords: ["cardiologist", "heart specialist", "MBBS", "FCPS Cardiology", "Dhaka", "Dr Sanwar Hossain"],
  openGraph: {
    title: "Dr. Md. Sanwar Hossain – Cardiologist",
    description: "Caring for Hearts with Expertise. Expert cardiologist in Dhaka, Bangladesh.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
