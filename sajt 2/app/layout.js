import "./globals.css";

export const metadata = {
  title: "USS Token",
  description: "Next-gen crypto ecosystem powered by USS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
        {children}
      </body>
    </html>
  );
}