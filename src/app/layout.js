  import "./globals.css";

  import Navbar from "@/components/layout/Navbar";
  import Footer from "@/components/layout/Footer";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
  export const metadata = {
    title: "Rudra Advertising",
    description: "Advertising Agency",
  };

  export default function RootLayout({ children }) {
    return (
      <html lang="en">
        <body> <AppRouterCacheProvider>
          <Navbar />

          {children}

          <Footer />
           </AppRouterCacheProvider>
        </body>
      </html>
    );
  }