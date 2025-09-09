import Providers from "./providers";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const metadata = {
  title: "پنل ادمین",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Providers>{children}</Providers>
        <ToastContainer className="font-vazirmatn" rtl={true} position="bottom-left" autoClose={3000} />
      </body>
    </html>
  );
}
