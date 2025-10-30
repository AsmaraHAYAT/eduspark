import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "EduSpark - Learn. Grow. Shine.",
  description: "A platform to ignite your learning journey.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        {/* Navbar */}
        <header className="flex justify-between items-center p-4 shadow-md bg-blue-100">
          <h1 className="text-2xl font-bold text-blue-600">EduSpark</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/about" className="hover:text-blue-600">About</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="text-center py-4 bg-blue-100 mt-10 text-sm text-gray-600">
          © 2025 EduSpark. Learn. Grow. Shine.
        </footer>
      </body>
    </html>
  );
}
