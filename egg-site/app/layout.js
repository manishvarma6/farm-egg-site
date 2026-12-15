export const metadata = {
  title: "Egg Farm - Fresh Eggs",
  description: "Check today's egg availability and rates.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#fffaf0" }}>{children}</body>
    </html>
  );
}
