import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

export const metadata = {
  title: "АВРЕЛИЯ — ювелирный дом",
  description: "Украшения ручной работы: кольца, серьги, ожерелья и браслеты."
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
