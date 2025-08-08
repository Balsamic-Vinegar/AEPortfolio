import { Carlito } from 'next/font/google'
import "./globals.css";

const carlito = Carlito({
    subsets: ['latin'],
    weight: ['400', '700'], // choose what you need
    display: 'swap',
})

export const metadata = {
  title: "WWportfolio",
  description: "Web portfolio for WW",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${carlito.className} antialiased bg-[#F5E4D7]`}
      >
        {children}
      </body>
    </html>
  );
}
