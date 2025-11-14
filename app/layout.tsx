import type { Metadata } from "next";
import { ADLaM_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const adlamDisplay = ADLaM_Display({ 
  weight: '400',
  subsets: ["latin"],
  variable: '--font-adlam-display',
});

export const metadata: Metadata = {
  title: "Encore - Waitlist",
  description: "Where Music is – Encore is",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body className={adlamDisplay.variable}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

