import "./globals.css";

export const metadata = {
  title: "Our Museum",
  description: "A private 3D memory museum.",
};

// `viewportFit: "cover"` lets the 3D scene extend under phone notches; the UI adds safe-area padding itself.
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f0c09",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
