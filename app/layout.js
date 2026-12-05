import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import { AuthProvider } from '@/context/AuthContext';

export const metadata = {
  title: "АВРЕЛИЯ — ювелирный дом",
  description: "Украшения ручной работы: кольца, серьги, ожерелья и браслеты."
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
